(function () {
  console.log("Script chargé");

  window.__submit = (function (originalSubmit) {
    return function () {
      var token = document.getElementById("captchaTurnstileUserResponseToken")?.value;
      if (token) {
        var input = document.createElement("input");
        input.type = "hidden";
        input.name = "captchaTurnstileUserResponseToken";
        input.value = token;
        document.forms[0].appendChild(input);
      }
      originalSubmit();
    };
  })(window.__submit);
})();
