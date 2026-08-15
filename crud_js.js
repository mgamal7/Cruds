//  0# Call All Inputs
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let createall = document.getElementById('createall');

let searchall = document.getElementById('search');
let searchbytitle = document.getElementById('st');
let searchbycategory = document.getElementById('sc');
let deleteall = document.getElementById('deleteall');

// console.log(title,price,taxes,ads,discount,total,count,category,createall,searchbytitle,searchbycategory,deleteall,searchall)
//  1# Get Total
function getTotal() {
	if (price.value > 0) {
		let result = +price.value + +taxes.value + +ads.value - +discount.value;
		total.innerHTML = 'Total :' + result;
		total.style.background = 'green';
		total.style.fontSize = '1rem';
	} else {
		total.innerHTML = 'Total';
		total.style.background = 'transparent';
	}
}
productsArr = [];
let tmp;
mode = 'create';

if (localStorage.number != null) {
	productsArr = JSON.parse(localStorage.number);
} else {
	let productsArr = [];
}
createall.onclick = function () {
	let newObj = {
		title: title.value.toLowerCase(),
		price: price.value,
		ads: ads.value,
		taxes: taxes.value,
		discount: discount.value,
		total: total.innerHTML,
		count: count.value,
		category: category.value.toLowerCase(),
	};

	//  2# Create Product
	//  6# Count
	if (mode === 'create') {
		if (count.value > 1) {
			for (let i = 0; i < count.value; i++) {
				productsArr.push(newObj);
			}
		} else {
			productsArr.push(newObj);
		}
	} else {
		productsArr[tmp] = newObj;
	}
	//  3# Save Those Products in The Local Storage
	localStorage.setItem('number', JSON.stringify(productsArr));
	clearInputs();
	readAll();
};

//  4# Clear Inputs
function clearInputs() {
	title.value = '';
	price.value = '';
	ads.value = '';
	taxes.value = '';
	discount.value = '';
	count.value = '';
	category.value = '';
	total.innerHTML = 'Total';
}
//  5# Read
function readAll() {
	let showhtml = '';
	for (i = 0; i < productsArr.length; i++) {
		showhtml += `<tr>
                <td>${i}</td>
                <td>${productsArr[i].title}</td>
                <td>${productsArr[i].price}</td>
                <td>${productsArr[i].taxes}</td>
                <td>${productsArr[i].ads}</td>
                <td>${productsArr[i].discount}</td>
                <td>${productsArr[i].total}</td>
                <td>${productsArr[i].category}</td>
                <td><button onclick="updateProduct(${i})"id="update">Update</button></td>
                <td><button onclick="deleteProduct(${i})" id="delete">Delete</button></td>
                </tr>`;
	}
	document.getElementById('table').innerHTML = showhtml;
}
readAll();

//  7# Delete
function deleteProduct(i) {
	productsArr.splice(i, 1);
	localStorage.number = JSON.stringify(productsArr);
	readAll();
}

deleteall.onclick = function () {
	productsArr.splice(0);
	localStorage.number = JSON.stringify(productsArr);
	readAll();
};
//  8# Update
function updateProduct(i) {
	title.value = productsArr[i].title;
	price.value = productsArr[i].price;
	ads.value = productsArr[i].ads;
	taxes.value = productsArr[i].taxes;
	discount.value = productsArr[i].discount;
	total.innerHTML = productsArr[i].total;
	category.value = productsArr[i].category;
	count.style.display = 'none';
	createall.innerHTML = 'Update';
	mode = 'update';
	tmp = i;
}

//  9# Search
function innervalue(value) {
	let showhtml = '';
	for (let i = 0; i < productsArr.length; i++) {
		if (productsArr[i].title.toLowerCase().includes(value)) {
			showhtml += `<tr>
                <td>${i}</td>
                <td>${productsArr[i].title}</td>
                <td>${productsArr[i].price}</td>
                <td>${productsArr[i].taxes}</td>
                <td>${productsArr[i].ads}</td>
                <td>${productsArr[i].discount}</td>
                <td>${productsArr[i].total}</td>
                <td>${productsArr[i].category}</td>
                <td><button onclick="updateProduct(${i})"id="update">Update</button></td>
                <td><button onclick="deleteProduct(${i})" id="delete">Delete</button></td>
                </tr>`;
		} else {
		}
	}
	document.getElementById('table').innerHTML = showhtml;
}

//  10# Clean Data
