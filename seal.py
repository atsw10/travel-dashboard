"""Local helper. Requires cryptography. Inputs stay outside the public repository."""
from base64 import b64encode
from getpass import getpass
from pathlib import Path
import hashlib, json, os, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

def seal(password, message):
    if len(password)<14 or not 0<len(message)<=40000:
        raise ValueError('Use a long passphrase and 1–40000 bytes of private text')
    salt, iv = os.urandom(16), os.urandom(12)
    key = hashlib.pbkdf2_hmac('sha256',password.encode(),salt,600000,32)
    ct = AESGCM(key).encrypt(iv,message,b'travel-private-v1')
    return dict(v=1, **{k:b64encode(v).decode() for k,v in [('salt',salt),('iv',iv),('ct',ct)]})

if __name__=='__main__':
    public,private,out=map(Path,sys.argv[1:])
    plan=json.loads(public.read_text(encoding='utf8'))
    password=getpass('Passphrase: ')
    if password!=getpass('Repeat: '):
        raise SystemExit('Passphrases differ')
    msg=private.read_text(encoding='utf8').encode()
    plan['encryptedNote']=seal(password,msg)
    with out.open('x',encoding='utf8') as target:
        json.dump(plan,target,ensure_ascii=False,indent=2)
