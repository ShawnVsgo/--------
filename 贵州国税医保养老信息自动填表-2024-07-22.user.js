// ==UserScript==
// @name         贵州国税医保养老信息自动填表
// @namespace    http://tampermonkey.net/
// @version      2024-07-22
// @description  try to take over the world!
// @author       You
// @match        https://etax.guizhou.chinatax.gov.cn/sbzs/sbf/yl/cxjmsb?jflx=dj
// @icon         https://www.google.com/s2/favicons?sz=64&domain=chinatax.gov.cn
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
     // Your code here...
    window.addEventListener('load', function() {
  // 加载完成后执行的代码
//    {
//         "公民身份号码": "xxxxxxxxxxxxxxxxxx",
//         "本户地址": "xxxxx",
//         "姓名": "xxx"
//     },
        const jsonDataArray = [];
        let code = `<div id="myDropdown" class="dropdown-content">
        <input type="text" placeholder="Search.." id="myInput" onkeyup="filterFunction()">
      </div>`;
    let rootDiv = document.querySelector('.header');
    rootDiv.innerHTML=code;
    // 获取具有 id="myDropdown" 的 div 元素
    let dropdownDiv = document.getElementById('myDropdown');
    dropdownDiv.style.display = 'fixed';
    dropdownDiv.style.position = 'relative;';
    dropdownDiv.style.backgroundColor = '#f6f6f6';
    dropdownDiv.style.minWidth = '230px';
    dropdownDiv.style.border = '1px solid #ddd';
    dropdownDiv.style.zIndex = '1';
    let myInput = document.getElementById('myInput');
    myInput.focus()

    /* 搜索功能 */
    window.filterFunction=function () {
        //清空上一次的a标签
        // 获取 dropdownDiv 下的所有 a 标签
        let aTags = dropdownDiv.getElementsByTagName('a');
       // 遍历并删除 a 标签
       for(let i = aTags.length - 1; i >= 0; i--) {
           dropdownDiv.removeChild(aTags[i]);
       }
        var input, filter, ul, li, a, i;
        input = document.getElementById("myInput");
        filter = input.value;
        //console.log(filter,"我的功能在这里");
        let div = document.getElementById("myDropdown");
        a = div.getElementsByTagName("a");

        //用于记录a的个数，当a为1时唯一值自动点击；也可以获取a用a.length来判断；我比较懒。。。。。
        let count =0;
        //把结果先装起来
        let arr = []
        for(let i in jsonDataArray) {

            if(filter&&jsonDataArray[i].姓名.indexOf(filter)>-1){
                count+=1;
                let newData=jsonDataArray[i];
                newData['index']=i;
                arr.push(jsonDataArray[i])
            }

        }

        arr.sort(function (a, b) {
            //console.log(a.姓名.length)
            return (a.姓名.length - b.姓名.length)
        })
        //上面排序完成后，显示
        for(let j in arr){
            //准备一个容器a
            let aTag = document.createElement('a');
            aTag.style.display='block'
            aTag.textContent = arr[j].本户地址+arr[j].姓名+arr[j].公民身份号码;
            //console.log(aTag.textContent,'@@@@@@@@@@@@')
            aTag.setAttribute('index', j);
            //设置a的点击事件
            aTag.addEventListener('click', function(event) {
                //获取下标
                let index = event.target.getAttribute('index');
                // 获取 dropdownDiv 下的所有 a span标签
                let aTags = dropdownDiv.getElementsByTagName('a');
                let oldSpan = dropdownDiv.getElementsByTagName('span');
                // console.log(oldSpan.length)
                if(oldSpan.length>0){
                     dropdownDiv.removeChild(oldSpan[0]);
                    }

                    // 遍历并删除每个 a 标签
                    for(let i = aTags.length - 1; i >= 0; i--) {
                        dropdownDiv.removeChild(aTags[i]);
                    }
                    let spanTag = document.createElement('span');
                    spanTag.innerText=arr[index].本户地址
                    dropdownDiv.appendChild(spanTag);
                    let ufv =document.querySelector("#jfrxx > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > input:nth-child(1)");
                    ufv.value=arr[index].公民身份号码
                    ufv.focus()
                    let xkmk = document.querySelector("div.form-item-owner:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > input:nth-child(1)")
                    xkmk.value = arr[index].姓名
                    xkmk.focus()
                   // let yvm = document.querySelector(".input__element_left")
                    ///yvm.focus()
                    //console.log('点击的 a 标签的 data-index 属性值为：' + ufv.value);
                   let xyb = document.querySelector("#jfrxx > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > button:nth-child(2)")
                   xyb.focus()
                });
            dropdownDiv.appendChild(aTag);
        }
        //判断a的个数
        let countATags = dropdownDiv.getElementsByTagName('a');
        if(countATags.length==1){
           countATags[0].click()
        }

    }



    }, false);



})();