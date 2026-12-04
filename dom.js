const title = document.querySelector('#title'); // id : #
const items = document.querySelectorAll('.item'); // class : .

console.log(title.textContent);
console.log(items.length);

items.forEach((item) => {
    console.log(item.textContent);
});

title.textContent = '제목 변경';
items[0].classList.add('active');
items[1].classList.toggle('active');

console.log(items[1].classList.contains('active'));

const box = document.querySelector('#box');
// box.textContent = '<b>bold</b>';
box.innerHTML = '<b>bold</b>';

// DOM Element 추가
const menu = document.querySelector('.menu');
const li = document.createElement('li');
li.className = 'item';
li.textContent = '블로그';
menu.append(li); // 맨 뒤에 추가
items[2].remove();
