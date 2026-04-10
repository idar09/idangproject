const message = `Semangatt kkaay pklnyaa selama 6 bulan di Lion semoga kamu disana lancar lancar
disini aku pasti bakal kangen banget sama kamu dimana aku udh gabisa liat kamu di sekolah :3
terimakasih juga sudah selalu menyemangati ku dalam segala perbuatanmu ke aku
kalau kamu kesulitan atau membutuhkan bantuan apapun or u want to share story about ur day im always here
tbh im to scared to say this im have interest on u and i wanna know more about u kkaaay^^`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");

    letterBox.style.display = "block";
    typedText.innerHTML = "";

    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}