// home work 

// 1 masala 

// function superarray(arr) {
//     let arr1 = arr.filter(x=> x > 0 && x % 2 === 0).map(x=> x*x)
//     return arr1
// }
// console.log(superarray([4,-3,9,5,-1,7,8]));

// 2 masala 

// function checktwoarray(arr1, arr2) {
//     for (let i = 0; i < arr1.length; i++) {
//        for (let j = 0; j < arr2.length; j++) {
//          if (arr1[i]===arr2[j]) {
//              return false
//          } else {
//              return true
//          }
//        }
//     }
// }
// console.log(checktwoarray([3,1], [4,0]))

// 3 masala 

    // function sortarray(...arr) {
    //     let a = arr.flat();
    //     let num = a.filter(x => typeof x === 'number')
    //     let str = [];
    //     for (let i = 0; i < num.length; i++) {
    //         str.push('nodejs');
    //     }
    //     let rvrsarr = num.reverse()
    //     return { numbers: num,reversed: rvrsarr, strings: str };
    // }
    // console.log(sortarray([1, 10], [2, 3, 4], "nodejs"));

    // 4 masala 

    // function splitnumber(number) {
    //     let a = Math.floor(number/2)
    //     let b = number - a 
    //     return [a,b]
    // }
    // console.log(splitnumber(-5));
    
    // 5 masala 

    // function sortByLength(arr) {
    //     return arr.sort((a, b) => a.length - b.length);
    // }
    // console.log(sortByLength(["a", "dddd", "bbb","cc"]));

    // 6 masala 

//     function superarray(arr) {
//     let arr1 = arr.sort((a,b)=>a-b).filter(x=> x > 0 && x % 2 === 0).map(x=> x*x)
//     return arr1
// }
// console.log(superarray([4,-3,9,5,-1,7,8,3,2]));

// 7 masala 

// function reverseimage(arr) {
//     let result = []
//     let a = arr.flat().reverse()
//     while (a.length > 0) {
//         result.push(a.splice(0, 3))
//     }
//     return result
// }
// console.log(reverseimage([[1,2,3],[4,5,6],[7,8,9]]))

// 8 masala 

// function changenumbertostring(a, b) {
//     let numbers = {
//         1: "one", 2: "two", 3: "three", 4: "four", 5: "five",
//         6: "six", 7: "seven", 8: "eight", 9: "nine", 10: "ten"
//     }   
//     let c = []  
//     for (let i = a; i <= b; i++) {
//         c.push(numbers[i] || i.toString())
//  }   
//     return c 
// }
// console.log(changenumbertostring(1, 5));

// 9 masala 

// function addtoarray(number) {
//     let result = []
//   for (let i = number; i >= 1; i--) {
//     result.push(i) 
//   } 
//   let f = []
//   let g = result.reverse()
//   while (g.length > 0) {
//       f.push(g.splice(0, 3))
//   }
  
//     return f
// }
// console.log(addtoarray(10));



