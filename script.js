document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();

  let vize = Number(document.getElementById("vize").value);
  let yilici = document.getElementById("yilici").value ? Number(document.getElementById("yilici").value) : vize;
  let final = Number(document.getElementById("final").value);
  let but = document.getElementById("but").value ? Number(document.getElementById("but").value) : null;
  let devamsiz = document.getElementById("devamsiz").checked;
  let sinavaGirdi = document.getElementById("sinavaGirdi").value;

  let sonuc = document.getElementById("sonuc");

  if (devamsiz) {
    sonuc.innerHTML = "Harf Notu: F1<br>Kaldı (Devamsız)";
    return;
  }

  if (sinavaGirdi === "hayir") {
    sonuc.innerHTML = "Harf Notu: F2<br>Kaldı (Sınava girmedi)";
    return;
  }

  let sinav = but !== null ? but : final;
  let basari = (0.4 * yilici + 0.6 * sinav).toFixed(2);

  if (sinav < 50) {
    sonuc.innerHTML = `Başarı Notu: ${basari}<br>Harf Notu: F3<br>Kaldı (Sınav < 50)`;
    return;
  }

  if (basari < 60) {
    sonuc.innerHTML = `Başarı Notu: ${basari}<br>Harf Notu: F3<br>Kaldı (Başarı < 60)`;
    return;
  }

  let harf = "";
  if (basari >= 90) harf = "A1";
  else if (basari >= 80) harf = "A2";
  else if (basari >= 70) harf = "B1";
  else if (basari >= 65) harf = "B2";
  else harf = "C";

  sonuc.innerHTML = `Başarı Notu: ${basari}<br>Harf Notu: ${harf}<br>Geçti`;
});

document.getElementById("sifirla").addEventListener("click", function () {
  document.getElementById("form").reset();
  document.getElementById("sonuc").innerHTML = "";
});