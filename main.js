    window.onload = function () {//يعنى اول لما صفحه window.onload نفذ الكود اللى جواها
      const user = JSON.parse(localStorage.getItem("loggedInUser"));//يعنى هخزن قيمه فى متغير اسمه user ومش ناويه اغيره بعدين و localstorge ده مكان تخزين داخل المتصفح وبستخدمه عشان 
      //اخزن بيانات تفضل موجوده حتى لو المستخدم قفل الموقع وفتحه تانى وكل حاجه فبه بتتخزن فى شكل string
      //وgetItem("loggedInUser") دي بتقول للمتصفح هاتلى القيمه المخزنه عند المفتاح loggedInUser لو مفيش قيمه بالمفتاح ده بترجع null
      //و استخدمت json.parse عشان localstorge بيخزن نصوص بس بس احنا خزنا object
      if (user) {//لو فى مستخدم مسجل دخول نوديه على صفحه البروفايل
        showProfile(user);
      } else {//لو مفيش نفتح صفحه التسجيل
        showRegister();
      }
    };

    function register() {//بنجيب القيم اللى المستخدم كتبها فى حقول التسجيل من خلال value
      const name = document.getElementById("registerName").value;
      const email = document.getElementById("registerEmail").value;
      const password = document.getElementById("registerPassword").value;

      if (!name || !email || !password) {//بنشيك اذا واحده من الخانات فاضيه 
        alert("Please fill in all fields.");//لو فى حاجه فاضيه بيظهر تنبيه ويتوقف ب return
        return;
      }

      const users = JSON.parse(localStorage.getItem("users")) || [];//بنجيب كل المستخدمين الللى اتسجلوا قبل كده لو مفيش حاجه محفوظه فى localstorage نبدأ بمصفوفه فاضيه []
      const emailExists = users.some(user => user.email === email);//بتشيك لو فى اى مستخدم عنده نفس الايميل some()لو لقت ترجع true

      if (emailExists) {//لو الايميل مستخدم قبل كده نعرض تنبيه ونوقف التسجيل 
        alert("This email is already registered.");
        return;
      }

      users.push({ name, email, password });//بنضيف المستخدم الجديد للمصفوفه 
      localStorage.setItem("users", JSON.stringify(users));//localstorge.setItem()بيحفظها كمجموعه نصوص و // json.stringify() بيحول المصفوفه لنص قابل للتخزين
      alert("Registered successfully! Now please login.");//بنظهر رساله نجاح //
      clearFields();// بنمسح المدخلات (clear)
      showLogin();//ونحول المستخدم على صفحه تسجيل الدخول
    }

    function login() {//بنجيب الايميل والباسورد اللى المستخدم كتبهم
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      const users = JSON.parse(localStorage.getItem("users")) || [];//بنجيب كل المستخدمين
      const matchedUser = users.find(user => user.email === email && user.password === password);//بندور المصفوفه على مستخدم الايميل والباسورد بتوعه يطابقوا اللى اتكتب  لو لقيناه بنخزنه فى matcheduser

      if (matchedUser) {//لو المستخدم موجود بنسجل دخوله عن طريق حفظه فى localstorge باسم liggedInUser و نعرض البروفايل و لو مش موجود يظهر تنبيه انه غلط
        localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
        showProfile(matchedUser);
      } else {
        alert("Incorrect email or password.");
      }
    }

    function showProfile(user) {//بتخفى التسجيل والدخول وبتعرض البروفايل و بتحط اسم المستخدم وايميله فى الصفحه
      document.getElementById("registerSection").classList.add("hidden");
      document.getElementById("loginSection").classList.add("hidden");
      document.getElementById("profileSection").classList.remove("hidden");
      document.getElementById("profileName").textContent = user.name;
      document.getElementById("profileEmail").textContent = user.email;
    }

    function logout() {//داله تسجيل الخروج   بنمسح المستخدم اللى كان مسجل دخول و نعلرض صفحه تسجيل الدخول من جديد
      localStorage.removeItem("loggedInUser");
      showLogin();
    }

    function showRegister() {//بتعرض سيكشن التسجيل وتخفى الباقى   بتمسح الحقول clearFinds()
      document.getElementById("registerSection").classList.remove("hidden");
      document.getElementById("loginSection").classList.add("hidden");
      document.getElementById("profileSection").classList.add("hidden");
      clearFields();
    }

    function showLogin() {//عرض صفحه تسجيل الدخول    نقس اللى فوق لكن للوجين (login)
      document.getElementById("registerSection").classList.add("hidden");
      document.getElementById("loginSection").classList.remove("hidden");
      document.getElementById("profileSection").classList.add("hidden");
      clearFields();
    }

    function clearFields() {//داله مسح البيانات    بتجيب كل عناصر ال<input> فى الصفحه   وبتخلى قيمتها فاضيه ("")
      document.querySelectorAll("input").forEach(input => input.value = "");
    }