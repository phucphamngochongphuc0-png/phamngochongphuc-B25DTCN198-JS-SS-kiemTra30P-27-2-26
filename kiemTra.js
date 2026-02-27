let products = [
    {id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true},
    {id: "P02", name: "Chuột Không Dây logitech", price: 45, category: "Phụ kiện", inStock: true},
    {id: "P03", name: "Bàn phím cơ keychron", price: 95, category: "Phụ kiện", inStock: false},
    {id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true},
    {id: "P05", name: "Tai nghe sony wh-1000xm5", price: 350, category: "Phụ kiện", inStock: true},
];
let show = (products) => {
    products.forEach(x => {
        x.console.log(x);
    });
}; 

let timKiem = (find, products) =>{
    let findProduct = products.filter((x) =>{
        return x.id.toLowerCase().includes(find.toLowerCase.trim());
        
    });
    return findProduct;
};

let find = prompt(`Nhập id sản phẩm cần tìm: (P01 - P05)`);


if(timKiem === false){
    console.log( 'Không tìm thấy sản phẩm');
}else{
    show(timKiem);
}

// filer điều kiện <= 0 in ra ..., thỏa mãn, in ra ....

let checkProducts = (products) => {
    products.every((x) =>{
        x.price > 0;
    });
    if(x.price === true){
        console.log( "Dữ liệu bảng giá hợp lệ");
    }else{
        console.log('hát hiện sản phẩm chưa cập nhậtgiá');
    }
};










    
