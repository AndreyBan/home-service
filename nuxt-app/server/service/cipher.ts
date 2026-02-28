import {
  scryptSync,
  createHmac,
  scrypt,
  randomBytes,
  createCipheriv,
  createDecipheriv
} from 'node:crypto'

const code = {
  getHash: (str: string) => {
    const secret: string = process.env.HASH_SECRET_KEY

    return createHmac('sha256', secret)
      .update(str)
      .digest('hex')
  },
  getCipher: (password: string) => {
    try {
      return new Promise(resolve => {
        const algorithm = 'aes-192-cbc'
        scrypt(process.env.CIPHER_SECRET_KEY, process.env.CIPHER_SALT, 24, (err, key) => {
          if (err) throw err
          const iv = randomBytes(16)
          const cipher = createCipheriv(algorithm, key, iv)
          let encrypted = cipher.update(password, 'utf8', 'hex') + cipher.final('hex')
          return resolve(`${ encrypted }:${ iv.toString('hex') }`)
        })
      })
    } catch (e) {
      return null
    }
  },
  getDecipher: (string: string) => {
    try {
      const algorithm = 'aes-192-cbc'
      const key = scryptSync(process.env.CIPHER_SECRET_KEY, process.env.CIPHER_SECRET_SALT, 24)
      let [password, iv] = string.split(':')

      iv = Buffer.from(iv, 'hex')
      const decipher = createDecipheriv(algorithm, key, iv)
      return decipher.update(password, 'hex', 'utf8') + decipher.final('utf8')
    } catch (e) {
      return null
    }
  }
}

export default code
