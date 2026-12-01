"""Read Dinis's signed guidance notes for Oscar's site (sent from /guidance/), and check each signature.

  python3 -I docs/keeper/build/guidance.py            fetch oscar-guidance-0001, -0002, ... until one is missing
  python3 -I docs/keeper/build/guidance.py FILE.json  check one signed note pasted by hand

A note counts only if its key fingerprint is in docs/keeper/guidance-keys.json, which holds keys Dinis has confirmed
in the keeper's own session. Prints each note with VALID / UNTRUSTED KEY / BAD SIGNATURE. Keeper's tool, b.site.oscar.
"""
import base64, hashlib, json, os, struct, sys, urllib.error, urllib.request
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.asymmetric.utils import encode_dss_signature
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.serialization import Encoding, PublicFormat

HERE = os.path.dirname(os.path.abspath(__file__))
KEYS = os.path.join(HERE, '..', 'guidance-keys.json')
API = 'https://dev.send.sgraph.ai'


def b64u(s):
    return base64.urlsafe_b64decode(s + '=' * (-len(s) % 4))


def check(note):
    payload, sig = note['payload'], base64.b64decode(note['signature'])
    p = json.loads(payload)
    j = p['key']
    pub = ec.EllipticCurvePublicNumbers(int.from_bytes(b64u(j['x']), 'big'), int.from_bytes(b64u(j['y']), 'big'), ec.SECP256R1()).public_key()
    fp = hashlib.sha256(pub.public_bytes(Encoding.DER, PublicFormat.SubjectPublicKeyInfo)).hexdigest()[:16]
    try:
        pub.verify(encode_dss_signature(int.from_bytes(sig[:32], 'big'), int.from_bytes(sig[32:], 'big')), payload.encode(), ec.ECDSA(hashes.SHA256()))
    except Exception:
        return 'BAD SIGNATURE', fp, p
    if fp != p.get('fp'):
        return 'BAD SIGNATURE', fp, p
    trusted = {k['fp'] for k in json.load(open(KEYS))['keys']} if os.path.exists(KEYS) else set()
    return ('VALID' if fp in trusted else 'UNTRUSTED KEY'), fp, p


def fetch(token):
    tid = hashlib.sha256(token.encode()).hexdigest()[:12]
    try:
        data = urllib.request.urlopen(f'{API}/api/transfers/download/{tid}', timeout=60).read()
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise
    key = hashlib.pbkdf2_hmac('sha256', token.encode(), b'sgraph-send-v1', 600000, 32)
    plain = AESGCM(key).decrypt(data[:12], data[12:], None)
    if plain[:7] == b'SGMETA\0':
        n = struct.unpack('>I', plain[6:10])[0]
        plain = plain[10 + n:]
    return json.loads(plain)


def show(label, note):
    status, fp, p = check(note)
    print(f'{label}: {status} key {fp} from {p.get("from")} at {p.get("at")}')
    print('  answers:', json.dumps(p.get('answers'), ensure_ascii=False))
    if p.get('note'):
        print('  note:', p['note'])


if __name__ == '__main__':
    if len(sys.argv) > 1:
        show(sys.argv[1], json.load(open(sys.argv[1])))
    else:
        for n in range(1, 10000):
            t = f'oscar-guidance-{n:04d}'
            note = fetch(t)
            if note is None:
                print(f'{n - 1} note(s) found')
                break
            show(t, note)
