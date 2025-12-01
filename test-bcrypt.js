import bcrypt from "bcrypt";

const plain = "123456";
const hash = await bcrypt.hash(plain, 10);

console.log("Hash correcto para 123456:");
console.log(hash);