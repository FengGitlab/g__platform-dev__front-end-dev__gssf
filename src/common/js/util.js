import Vue from "vue";

Date.prototype.format = function (fmt) {
  var o = {
    "M+": this.getMonth() + 1,
    "d+": this.getDate(),
    "H+": this.getHours(),
    "m+": this.getMinutes(),
    "s+": this.getSeconds(),
    "S+": this.getMilliseconds()
  };
  //因为date.getFullYear()出来的结果是number类型的,所以为了让结果变成字符串型，下面有两种方法：
  if (/(y+)/.test(fmt)) {
    //第一种：利用字符串连接符“+”给date.getFullYear()+""，加一个空字符串便可以将number类型转换成字符串。
    fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
  }
  for (var k in o) {
    if (new RegExp("(" + k + ")").test(fmt)) {
      //第二种：使用String()类型进行强制数据类型转换String(date.getFullYear())，这种更容易理解。
      fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(String(o[k]).length)));
    }
  }
  return fmt;
};

String.prototype.parse = function (fmt) {
  fmt = fmt || 'yyyy-MM-dd';
  var obj = {
    y: 0,
    M: 1,
    d: 0,
    H: 0,
    h: 0,
    m: 0,
    s: 0,
    S: 0
  };
  let str = this;
  fmt.replace(/([^yMdHmsS]*?)(([yMdHmsS])\3*)([^yMdHmsS]*?)/g, function (m, $1, $2, $3, $4, idx, old) {
    str = str.replace(new RegExp($1 + '(\\d{' + $2.length + '})' + $4), function (_m, _$1) {
      obj[$3] = parseInt(_$1);
      return '';
    });
    return '';
  });
  obj.M--; // 月份是从0开始的，所以要减去1
  var date = new Date(obj.y, obj.M, obj.d, obj.H, obj.m, obj.s);
  if (obj.S !== 0) date.setMilliseconds(obj.S); // 如果设置了毫秒
  return date;
};

Number.prototype.timeToRange = function (separator) {
  let mss = this;
  var hours = parseInt((mss % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = parseInt((mss % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = (mss % (1000 * 60)) / 1000;

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  if (!separator) {
    separator = ":"
  }
  return hours + separator + minutes + separator + seconds;
}

Vue.prototype.isBlank = function (val) {
  return val === null || val === undefined || val === "";
}

Vue.prototype.isMobile = function () {
  let flag = navigator.userAgent.match(/(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i)
  return flag;
}

Vue.prototype.isIE = function () {
  let flag = !!window.ActiveXObject || "ActiveXObject" in window;
  return flag;
}

Vue.prototype.randomColor = function () {
  function hslToRgb(hsl) {
    let H = hsl[0];
    let S = hsl[1];
    let L = hsl[2];
    var R, G, B;
    if (+S === 0) {
      R = G = B = L; // 饱和度为0 为灰色
    } else {
      var hue2Rgb = function (p, q, t) {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      var Q = L < 0.5 ? L * (1 + S) : L + S - L * S;
      var P = 2 * L - Q;
      R = hue2Rgb(P, Q, H + 1 / 3);
      G = hue2Rgb(P, Q, H);
      B = hue2Rgb(P, Q, H - 1 / 3);
    }
    return [Math.round(R * 255), Math.round(G * 255), Math.round(B * 255)];
  }

  function random(min, max) {
    let num = Math.random();
    while (num < min || num >= max) {
      num = Math.random();
    }
    return num;
  }

  // 获取随机HSL
  function randomHsl() {
    var H = Math.floor(random(0, 1) * 20) / 20;
    var S = Math.floor(random(0.4, 0.8) * 20) / 20;
    var L = Math.floor(random(0.4, 0.8) * 20) / 20;
    return [H, S, L];
  }

  function addZero(str, len) {
    let zeroLen = len - str.length;
    for (let i = 0; i < zeroLen; i++) {
      str = "0" + str;
    }
    return str;
  }

  function rgbNumberToHex(rgb) {
    let R = rgb[0];
    let G = rgb[1];
    let B = rgb[2];

    return "#" + addZero(R.toString(16)) + addZero(G.toString(16)) + addZero(B.toString(16));
  }

  return rgbNumberToHex(hslToRgb(randomHsl()));
}