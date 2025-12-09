section = document.querySelector("#board");
container = section.querySelector(".container");
addButton = section.querySelector(".add-button");
nameInput = section.querySelector("input[name='name']");
colorInput = section.querySelector("input[name='color']");
loadButton = section.querySelector(".load-button");
// 황서범box = container.querySelector(".box"); //박스의 첫번째가 지정됨
boxes = container.querySelectorAll(".box");
// // boxes[2]

// let firstbox = null;
// let clickCount = 0;

var boxes = new Array();
// var index = 0;

container.onclick = function(e){

      targetBox = e.target;

      container.removeChild(targetBox);


}


loadButton.onclick = function(){
      console.log("loadButton clicked");

// -----------------원격으로 요청하기----------------      
      var xhr = new XMLHttpRequest();
      xhr.open("GET", "data.json", false); //주소창에 주소입력
      xhr.send(); //요청
      xhr.responseText; //결과로 요청한 문서 도착
      console.log(xhr.responseText); //그 결과를 콘솔에 출력

// -----------------------------------------------
      var data = JSON.parse(xhr.responseText);

// // ----------------------------------------i=o
//       for(var i=0; i < data.length; i++){
//             // if( i !=1)
//             // if(data[i].name !="강호동")
//             var name = data[i].name;
//             var bgcolor = data[i]["bg-color"];
//             var box = document.createElement("div");
//             box.className = "box";
//             box.textContent = name;
//             box.style.backgroundColor = bgcolor;
//             container.appendChild(box);
//             if (name == "강호동")
//                   break;
                  
//       }


      for(var [index,item] of data.entries()){
            var name = item.name;
            var bgcolor = item["bg-color"];
            var box = document.createElement("div");
            var positionX = 0;
            var positionY = 0;

            box.className = "box";
            box.textContent = name;
            box.style.backgroundColor = bgcolor;
            container.appendChild(box);

            box.style.left = positionX + "px";
            box.style.top = positionY + "px";

            // if(index === 2) break;

            setTimeout(function(){
                box.style.left="100px";
                box.style.top="100px";  
            }, 10);
      }

      setTimeout(function(){
            console.log("3초 후")
      }, 3000);
}

// ================Node===================
      // console.log(targetBox.nodeType);

      // if(targetBox.nodeType == 1){
      //       console.log(targetBox.nodeName);
      //       console.log(targetBox.nextElementSibling);
      //       // console.log(targetBox.nextSibling.nodeType);
      //       console.log(targetBox.nextElementSibling.nextElementSibling);
      //       // console.log(targetBox.nextSibling.nextSibling,nodeType);

      // }

      // if(targetBox.classList.contains("box")){
      //       var username = targetBox.textContent;
      //       console.log(username + "님이 나가셨습니다.");
      



      // boxes.push(targetBox);
      // // boxes[3] = targetBox;
      // // index = index + 1;

      // console.log(boxes);
      // console.log(boxes.length);

      // clickCount++;

      // if(clickCount==1) { firstbox = e.target;
      //   firstbox.style.border = "3px solid red";}
      // else if(clickCount==2) { let secondbox = e.target;
      //                          let firstcolor = firstbox.style.backgroundColor;
      //                          let secondcolor = secondbox.style.backgroundColor;
      //                          firstbox.style.backgroundColor = secondcolor;
      //                          secondbox.style.backgroundColor = firstcolor;
      //                          firstbox.style.border = "";
      //                          clickCount = 0;}


addButton.onclick = function(e){
        var username = nameInput.value;
        var boxcolor = colorInput.value;

        box = document.createElement("div");
        box.className = "box";
        box.style.backgroundColor = boxcolor;
        txtNode = document.createTextNode(username);
        box.appendChild(txtNode);
        container.appendChild(box);

        e.stopPropagation();

}



    // //1.이름 입력 박스에서 이름을 가져온다.
    // // nameInput.value = "김으남바보";
    // // nameInput.type = "button";
    // // nameInput.placeholder = "김으남바보";

    // //2.박스를 생성한다.
    // box = document.createElement("div");

    // //3.박스를 컨테이너에 추가한다. 
    // container.appendChild(box);

    // //4.박스에 스타일을 추가한다.
    // box.className = "box";

    // //5.박스에 컨텐츠를 추가한다.
    // txtNode = document.createTextNode(username);
    // box.appendChild(txtNode);
    // //  text.textContent = username;


    // ==========기본식==============

    // var x = new Number(10);
    // console.log(x.valueOf());

    // var str = new String("Hello");
    // console.log(str.valueOf());

    // var bool = new Boolean(true);
    // console.log(bool.valueOf());

    // =========array 객체============

    // var nums = new Array();
    // nums[0] = 3;
    // nums[1] = 5;
    // nums[2] = 7;
    // nums[3] = 9;
    // nums[4] = 11;

    // console.log(nums);

    // nums.splice(2,0,100);
    // console.log(nums);


    // ========Object================

//     var exam = new Object();
//     exam.name = "김으남";
//     exam.age = 5;
//     exam.gender = "남";
//     console.log(exam);
//     console.log(exam["name"]);
//     console.log(exam.age);

//     delete exam.name;
//     console.log(exam.name);


//     var code = "var x = 10;";
//     eval(code);
//     console.log(x);


// =========JSON 파서===============

// var data = '{"kor":30, "eng":40, "math":50}';
// var exam = JSON.parse(data);
// console.log(exam.kor);


// ======비교연산자===========

// var x = 3;
// var y = 3;
// var z = new Number(3);

// console.log(x==y); //true
// console.log(x===z); //false
// console.log(x===y); //true
// console.log(y!==z); //true
