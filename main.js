// ==UserScript==
// @name         网易我的世界论坛头像显示
// @namespace    Qiguai
// @version      1.0
// @description  这可以显示网易我的世界的头像
// @author       QiguaiAAAA
// @match        https://mc.netease.com/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @connect      mc-uc.netease.com
// @grant        unsafeWindow
// ==/UserScript==

(function() {
    'use strict';
    function write(){
        var change = document.getElementsByClassName("authi"); //获取元素列表
        var data;
        if(change[0] == null){ //如果没有就停止运行
            console.log("no");
            return;
        }

        for(var i=0;i<=change.length;i++){
            data = new URL(change[i].getElementsByTagName("a")[0].href); //获取元素内的URL
            var uid_all = new URLSearchParams(data.search).get("uid"); //通过URL获取到用户uid
            if(uid_all == null){ //如果没有uid就跳过
                continue;
            }
            var uid_a = String(uid_all); //复制一份uid
            var uid = uid_a.split(""); //分解uid
            for(var n = uid.length;n<9;n++){ //根据分解后的uid，对原uid前增0
                uid_a = "0"+uid_a;
            }
            uid = uid_a.split(""); //再次分解，得到正确的分解数据

            var img = document.createElement("IMG"); //创建图片元素
            img.onerror = function(){ //如果用户未设置头像，就改为默认头像
                this.onerror=null;
                this.src="https://mc-uc.netease.com/images/noavatar_middle.gif";
            }
            img.src = "https://mc-uc.netease.com//data/avatar/"+uid[0]+uid[1]+uid[2]+"/"+uid[3]+uid[4]+"/"+uid[5]+uid[6]+"/"+uid[7]+uid[8]+"_avatar_middle.jpg"; //通过uid获取到头像图片链接
            img.style = "border-style: solid;border-color: #ffffff;border-width: 5px"; //增加白色边框

            var a = document.createElement("A"); //创建链接
            a.href = "https://mc.netease.com/home.php?mod=space&uid="+uid_all; //根据uid获取到用户主页面
            a.target = "_blank"; //新窗口打开
            a.appendChild(img); //加入图片
            change[i].appendChild(a); //加入页面
        }
    }
    write();
})();
