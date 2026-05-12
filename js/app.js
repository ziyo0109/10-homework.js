// Son musbat, manfiy yoki nol ekanligini aniqlovchi function yozing.
// Son juft yoki toq ekanligini aniqlovchi function yozing.
// Ikki sonning kattasini topuvchi function yozing.
// Yoshga qarab foydalanuvchi balog‘at yoshiga yetgan yoki yetmaganini aniqlovchi function yozing.
// 1 dan n gacha sonlarni chiqaruvchi function yozing.
// 1 dan n gacha juft sonlarni chiqaruvchi function yozing.
// 1 dan n gacha toq sonlarni chiqaruvchi function yozing.
// Son 5 ga bo‘linadimi yoki yo‘qligini tekshiruvchi function yozing.
// 1 dan n gacha sonlar yig‘indisini topuvchi function yozing.
// Sonning kvadratini chiqaruvchi function yozing.
// Uchta son ichidan eng kattasini topuvchi function yozing.
// Son 10 dan katta, kichik yoki teng ekanligini aniqlovchi function yozing.
// n dan 1 gacha sonlarni teskari tartibda chiqaruvchi function yozing.
// Sonning faktorialini topuvchi function yozing.
// Bahoga qarab A, B yoki C natija chiqaruvchi function yozing.
// Son nechta xonali ekanligini aniqlovchi function yozing.
// 1 dan n gacha sonlarning kvadratini chiqaruvchi function yozing.
// Son bir vaqtning o‘zida 3 va 5 ga bo‘linishini tekshiruvchi function yozing.
// n gacha bo‘lgan sonlar ichidan faqat 5 ga bo‘linadiganlarini chiqaruvchi function yozing.
// Ikki son orasidagi barcha sonlarni chiqaruvchi function yozing.


// homework
// 1.
function sonTuri(son) {
    if (son > 0) {
        return "Musbat";
    } else if (son < 0) {
        return "Manfiy";
    } else {
        return "Nol";
    }                               
}
console.log(sonTuri(5));   // Musbat
console.log(sonTuri(-3));  // Manfiy
console.log(sonTuri(0));   // Nol

// 2
function juftTokiToq(son) {
    if (son % 2 === 0) {
        return "Juft";
    } else {
        return "Toq";
    }
}
console.log(juftTokiToq(4));  // Juft
console.log(juftTokiToq(7));  // Toq

// 3
function kattaSon(son1, son2) {
    if (son1 > son2) {
        return son1;
    } else if (son2 > son1) {
        return son2;
    } else {
        return "Sonlar teng";
    }
}
console.log(kattaSon(5, 10));  // 10
console.log(kattaSon(15, 7));  // 15
console.log(kattaSon(8, 8));   // Sonlar teng

// 4
function balogAtYosh(yosh) {
    if (yosh >= 18) {
        return "Balog'at yoshiga yetgan";
    } else {
        return "Balog'at yoshiga yetmagan";
    }
}
console.log(balogAtYosh(20));  // Balog'at yoshiga yetgan
console.log(balogAtYosh(15));  // Balog'at yoshiga yetmagan

// 5
function sonlarChiq(n) {
    let result = [];
    for (let i = 1; i <= n; i++) {
        result.push(i);
    }
    return result;
}
console.log(sonlarChiq(5));  // [1, 2, 3, 4, 5]

// 6
function juftSonlarChiq(n) {
    let result = [];
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            result.push(i);
        }
    }
    return result;
}
console.log(juftSonlarChiq(10));  // [2, 4, 6, 8, 10]

// 7
function toqSonlarChiq(n) {
    let result = [];
    for (let i = 1; i <= n; i++) {
        if (i % 2 !== 0) {
            result.push(i);
        }
    }
    return result;
}
console.log(toqSonlarChiq(10));  // [1, 3, 5, 7, 9]

// 8
function beshgaBolunadimi(son) {
    if (son % 5 === 0) {
        return "Son 5 ga bo'linadi";
    } else {
        return "Son 5 ga bo'linmaydi";
    }
}
console.log(beshgaBolunadimi(10));  // Son 5 ga bo'linadi
console.log(beshgaBolunadimi(12));  // Son 5 ga bo'linmaydi

// 9
function sonlarYigindisi(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log(sonlarYigindisi(5));  // 15

// 10
function kvadrat(son) {
    return son * son;
}
console.log(kvadrat(4));  // 16

// 11

// 12
function ondanKattaKichik(son) {
    if (son > 10) {
        return "Son 10 dan katta";
    } else if (son < 10) {
        return "Son 10 dan kichik";
    } else {
        return "Son 10 ga teng";
    }   
}
console.log(ondanKattaKichik(12));  // Son 10 dan katta
console.log(ondanKattaKichik(8));   // Son 10 dan kichik
console.log(ondanKattaKichik(10));  // Son 10 ga teng

// 13
function teskariSonlar(n) {
    let result = [];
    for (let i = n; i >= 1; i--) {
        result.push(i);
    }
    return result;
}
console.log(teskariSonlar(5));  // [5, 4, 3, 2, 1]

// 14

// 15
function bahoNatija(baho) {
    if (baho >= 90) {
        return "A";
    } else if (baho >= 75) {
        return "B";
    } else if (baho >= 60) {
        return "C";
    } else {
        return "F";
    }
}
console.log(bahoNatija(95));  // A
console.log(bahoNatija(80));  // B
console.log(bahoNatija(65));  // C
console.log(bahoNatija(50));  // F 

// 16
function xonaliSon(son) {
    return son.toString().length;
}
console.log(xonaliSon(12345));  // 5
console.log(xonaliSon(7));      // 1

// 17
function kvadratlarChiq(n) {
    let result = [];
    for (let i = 1; i <= n; i++) {
        result.push(i * i);
    }
    return result;
}
console.log(kvadratlarChiq(5));  // [1, 4, 9, 16, 25]


// 18
function uchVabeshgaBolunadimi(son) {
    if (son % 3 === 0 && son % 5 === 0) {
        return "Son 3 va 5 ga bo'linadi";
    } else {
        return "Son 3 va 5 ga bo'linmaydi";
    }
}
console.log(uchVabeshgaBolunadimi(15));  // Son 3 va 5 ga bo'linadi
console.log(uchVabeshgaBolunadimi(9));   // Son 3 va 5 ga bo'linmaydi 


// 19

// 20
function sonlarOrasidagi(son1, son2) {
    let result = [];
    let min = Math.min(son1, son2);
    let max = Math.max(son1, son2);
    for (let i = min + 1; i < max; i++) {
        result.push(i);
    }
    return result;
}
console.log(sonlarOrasidagi(3, 8));  // [4, 5, 6, 7]
