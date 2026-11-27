// Códigos de acceso válidos (ver utils/acceso.js): de cada uno solo se guarda
// su hash y el nombre de quien lo tiene cifrado con el propio código, para
// que el repositorio público no muestre ni códigos ni nombres.
// No se editan a mano, sino con scripts/codigo.js:
//   npm run codigo -- <nombre>                  crea un código nuevo
//   npm run codigo -- BFS-XXXX-XXXX <nombre>    le cambia el nombre
//   npm run codigo -- --quitar <código|nombre>  le quita el acceso
// Tras cualquier cambio hay que desplegar. Al quitar un código, la próxima vez
// que esa persona abra la app se le volverá a pedir.

// Canal de ntfy.sh al que llega un aviso cada vez que un código se activa en
// un dispositivo nuevo. Suscríbete a él en la app ntfy para recibirlos.
export const CANAL_AVISOS = 'bfsplay-6491a41c0ec2f0ed';

export const CODIGOS = [
  { hash: 'b5743cf0701e2c5fde21842e60104a22c149e48b1b938858fb6dfeda4aa9c116', iv: '38fc3259', nombre: '06a2185f8de011e54cdb' },
  { hash: '442c990b892e9495fadb6ca1a6a71198e3571b0e0045fa8721c50c342b67c3a0', iv: 'c2c04f76', nombre: 'a0204d07f0ddcee9910d' },
  { hash: 'b349a8cb3662d49d20d9173b08a3c3e8c2e0f99d98dd9b91f453cba656091ace', iv: '32cb07be', nombre: 'a78907d4f7214b1dad65' },
  { hash: 'e4e0a0db52f7aa99ed4e08d3652f50868c3d35b3dc664ed6f055d6869f1da17c', iv: '04b600ef', nombre: '5b7e5b30640cc20d3b2e' },
  { hash: '5eab901070f2f9e6ac6952339f287be64d028a19f064ab50be3ae19d9ee99831', iv: 'da00495b', nombre: '309cf8e16cd51bb4f877' },
];
