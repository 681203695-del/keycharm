
function toggleMenu() {
    const nav = document.getElementById("mainNav");
    nav.classList.toggle("show");
}

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("quizForm");

    if (form) {

        form.addEventListener("submit", e => {
            e.preventDefault();

            let score = 0;

            const questions = [
                ...document.querySelectorAll(".quiz-question")
            ];

            questions.forEach((q, i) => {

                const answer = q.dataset.answer;
                const chosen = q.querySelector("input:checked");
                const box = q.querySelector(".explanation");

                const correct = chosen && chosen.value === answer;

                if (correct) {
                    score++;
                }

                box.classList.add("show");

                box.innerHTML =
                    (correct ? "✓ ตอบถูกต้อง" : "✗ ยังไม่ถูกต้อง")
                    + " — " + q.dataset.explain;

            });

            const result = document.getElementById("quizResult");

            let message =
                score === 6
                    ? "ยอดเยี่ยม! คุณเข้าใจการรู้เท่าทันข่าวปลอมได้ดี"
                    : score >= 4
                        ? "ทำได้ดี ยังมีบางประเด็นที่ควรทบทวน"
                        : "ลองทบทวนบทเรียนอีกครั้ง แล้วกลับมาทำแบบทดสอบใหม่นะ";

            result.innerHTML =
                "<strong>" + score + " / " + questions.length + " คะแนน</strong>"
                + "<p>" + message + "</p>";

            result.classList.add("show");

            result.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

        form.addEventListener("reset", () => {

            setTimeout(() => {

                document.querySelectorAll(".explanation").forEach(x => {
                    x.classList.remove("show");
                    x.textContent = "";
                });

                const r = document.getElementById("quizResult");

                r.classList.remove("show");
                r.innerHTML = "";

            }, 0);

        });

    }

});
