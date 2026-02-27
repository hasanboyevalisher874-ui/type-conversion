// 1-masala: Yoshni hisoblash
// Foydalanuvchidan tugвЂilgan yilini prompt orqali oling.
// Yil string boвЂladi
// Uni numberga oвЂgiring
// Hozirgi yil 2026 deb oling
// Yoshini hisoblab alert yoki console.log qiling

let birthday = prompt("Tugilgan yilingizni kiriting:");
let nowyears = 2026;
let age = nowyears - Number(birthday);
console.log(age);
console.log();
//=================================================

// 2-masala: Doira yuzasi
// Foydalanuvchidan radiusni oling.
// S = ПЂ * rВІ
// Math.PI ishlating
// Math.pow() yoki r * r ishlating
// Natijani 2 xonagacha yaxlitlang (toFixed(2))

let radius = prompt("Iltimos, doiraning radiusini kiriting:");
radius = Number(radius);
let yuza = Math.PI * Math.pow(radius, 2);
yuza = Math.trunc(yuza);
console.log(yuza);
console.log();
//===========================================================

// 3-masala: 4-darajali ildiz
// Foydalanuvchidan son oling.
// 4-darajali ildizni hisoblang
// Math.pow(son, 1/4) ishlating

let ildiz = prompt("Ildiz topish uchun raqam kiriting:");
let darajasi = Math.pow(ildiz, 1 / 4);
darajasi = Math.trunc(darajasi);
console.log(darajasi);

//==========================================================

// 4-masala: Valyuta konvertatsiyasi
// Dollar kursi: 12 500 soвЂm.
// Foydalanuvchi dollarni string koвЂrinishda kiritadi.
// Numberga oвЂgiring
// SoвЂmga aylantiring
// Natijani chiqaring

let dollor = prompt("Xoxlagan summanggizni kiriting:");
dollor = Number(dollor);
let valyuta = 12.5;
let hisob = dollor * valyuta;
console.log(hisob.toLocaleString("en-US", { minimumFractionDigits: 3 }));
console.log();

//==============================================

// 5-masala: Tasodifiy son
// 22dan 99 gacha random son chiqaring.

let random = Math.floor(Math.random() * (99 - 22 + 1));
console.log(random);
console.log();

//===========================================

// Eng kattasini topish
// Foydalanuvchidan 3 ta son oling.
// Numberga oвЂgiring
// Math.max() bilan eng kattasini toping

let son = prompt("1-sonni kiriting:");
let son2 = prompt("2-sonni kiriting:");
let son3 = prompt("3-sonni kiriting:");
let kattasini = Math.max(son, son2, son3);
console.log(kattasini);
console.log();
// =============================================

// Yaxlitlash farqi
// Foydalanuvchi 4.7 sonini kiritsin.
// Quyidagilarni alohida chiqaring:
// Math.round()
// Math.floor()
// Math.ceil()
// Math.trunc()
// Farqini tushuntirib bering.

let raqam = prompt("Iltimos 4.7 9.3 93.8 shunga oxshagan son kiriting:");
raqam2 = Number(raqam);
raqam3 = Math.round(raqam);
raqam4 = Math.floor(raqam);
raqam5 = Math.ceil(raqam);
raqam6 = Math.trunc(raqam);
console.log(raqam2, raqam3, raqam4, raqam5, raqam6);
console.log();

//============================================

// Begin1. To`g`ri to`rtburchakning tomonlari a va b berilgan. Uning yuzasi va perimetri aniqlansin.
// S = a * b
// P = 2 * (a + b)
let a = 12;
let b = 32;
let S = a * b;
let P = 2 * (a + b);
console.log(S, P);
console.log();

//============================================

// Begin2. Aylananing diametri d berilgan. Uning uzunligi va yuzasi aniqlansin.
// L = ПЂ * d
// ПЂ = 3.14
// r = d / 2;
// S = ПЂ * r^2
let d = 35;
let pb = 3.14;
let lemon = pb * d;
let r = d / 2;
let ser = pb * (r * r);
console.log(ser);

//============================================

// Begin3. Kubning yon tomoni a berilgan. Uning hajmini V va to`la sirti S aniqlansin.
// V = a^3
// S = 6 * a^2

let atomni = 35;
let hajm = 6 * (a * a);
console.log(hajm);

//============================================

// Begin4. Paralelepepidning tomonlari a, b, c berilgan. Uning hajmi Vni va to'la sirti Sni aniqlansin.
// V = a * b * c
// S = 2 * (a * b + b * c + a * c)
let aa = 72;
let bb = 83;
let cc = 82;
let V = aa * bb * cc;
let SSS = 2 * (aa * bb + bb * cc + aa * cc);
console.log(V, SSS);

//============================================

// Begin5. Ikkita son a va b berilgan. Ularning o`rta arifmetigi M aniqlansin.
// M = (a + b) / 2
let aaa = 42;
let bbb = 93;
let M = (aaa + bbb) / 2;
console.log(M);
//============================================

// Begin6. To`gri uchburchakning katetlari a va b berilgan. Uning gipotenuzasi c va perimetri P aniqlansin.
// c = a2+b2
// P = a + b + c
let aaaa = 142;
let bbbb = 193;
let ccc = aaaa * aaaa + bbbb * bbbb;
let PP = aaaa + bbbb + ccc;
console.log(PP);

//============================================

// Begin7. Umumiy markazga bo`lgan ikkita aylana radiusi berilgan. r1, r2. (r1 > r2). Ularning yuzalari S1 va S2, ularning ayirmasi S aniqlansin.
// S1 = ПЂ * r1
// S2 = ПЂ * r2
// S = ПЂ * (r1^2 в€’ r2^2).
let r1 = 75;
let r2 = 57;
let S1 = pb * r1;
let S2 = pb * r2;
let javob = pb * (r1 * r1 - r2 * r2);
console.log(javob);

//============================================

let L = 92;
const pi = 3.14;
let R = L / (2 * pi);
let SSSS = pi * (R, 2);
console.log(R.toFixed(2));
console.log(SSSS.toFixed(2));

// Begin9. Masofa formulasi Math.sqrt (ildiz) va daraja bilan bo'lishi kerak
let x1 = 1;
let x2 = 2;
let y1 = 1;
let y2 = 2;
let LL = Math.sqrt(x1 - x2, 2 + (y1 - y2), 2);
console.log(LL);

// Begin10. O'zgaruvchi nomlari bir xil bo'lishi kerak
let an = 1;
let bn = 2;
let cn = 3;

let temp = an;
an = bn;
bn = cn;
cn = temp;

console.log("A:", an, "B:", bn, "C:", cn);

// Begin11. Daraja Math.pow yoki  bilan yoziladi, ko'paytirish belgisi (*) tushib qolgan
let x = 55;
let y = 4 * Math.pow(x - 3, 6) - 7 * Math.pow(x - 3, 3) + 2;
console.log(y);

// Begin12. O'zgaruvchilarni e'lon qilish (let/const) kerak
let son1 = 2; // 65 juda katta son, 2 bilan tekshiramiz
let son22 = Math.pow(son1, 3);
let son33 = Math.pow(son1, 6);
let son44 = Math.pow(son1, 9);
let son55 = Math.pow(son1, 15);
console.log(son22, son33, son44, son55);

// Begin13.
let Tf = 75;
let tc = ((Tf - 32) * 5) / 9;
console.log(tc.toFixed(2));

// Begin14. Hisob-kitob uchun string ("som") qo'shish mumkin emas, faqat sonlar kerak
let X_kg = 2; // necha kg
let A_narx = 45000; // jami narxi
let Y_kg = 3;
let B_narx = 52000;

let bir_kg_shok = A_narx / X_kg;
let bir_kg_konf = B_narx / Y_kg;
let farqi = Math.abs(bir_kg_shok - bir_kg_konf);
console.log("Farqi: " + farqi + " so'm");

// Begin15. Sonlarni nuqta bilan yozmang (45.000 bu 45 degani), va "som" qo'shmang
let kg_X = 3;
let narx_A = 65000;
let kg_Y = 5;
let narx_B = 52000;

let jami = kg_X * narx_A + kg_Y * narx_B;
console.log("Abdulaziz jami savdo qildi: " + jami + " so'm");
