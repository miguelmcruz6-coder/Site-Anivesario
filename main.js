import { addBirthday, getBirthdays, deleteBirthday } from "./crud.js";

const form = document.getElementById("birthdayForm");
const birthdayList = document.getElementById("birthdayList");
const highlight = document.getElementById("highlight");
const abaBirthday = document.getElementById("aniversarioHoje");
let aniversario = false;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const birthDate = document.getElementById("birthDate").value;

  addBirthday(name, birthDate);

  form.reset();
});

function getNextBirthdayDate(dateString) {
  const today = new Date();

  const birth = new Date(dateString);

  const nextBirthday = new Date(
    today.getFullYear(),
    birth.getMonth(),
    birth.getDate()
  );

  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  return nextBirthday;
}

function getAge(dateString) {
  const today = new Date();
  const birth = new Date(dateString);

  let age = today.getFullYear() - birth.getFullYear();

  const nextBirthday = new Date(
    today.getFullYear(),
    birth.getMonth(),
    birth.getDate()
  );

  if (today > nextBirthday) {
    age += 1;
  }

  return age;
}

function sortBirthdays(list) {
  return list.sort((a, b) => {
    return getNextBirthdayDate(a.birthDate) - getNextBirthdayDate(b.birthDate);
  });
}

function formatNextBirthday(dateString) {
  const nextBirthday = getNextBirthdayDate(dateString);

  return nextBirthday.toLocaleDateString("pt-BR");
}

function renderBirthdays(list) {
  birthdayList.innerHTML = "";
  highlight.innerHTML = "";

  aniversario = false;

  if (list.length === 0) {
    birthdayList.innerHTML = "<p>Nenhum aniversariante cadastrado.</p>";
    return;
  }

  const sorted = sortBirthdays(list);

  const next = sorted[0];

  const today = new Date().toLocaleDateString("pt-BR");

  const birthdayToday = sorted.find(
    (person) => formatNextBirthday(person.birthDate) === today
  );

  if (birthdayToday) {
    abaBirthday.style.display = "block";

    abaBirthday.innerHTML = `
    <h1>🥳🎉PARABÉNS🎉🥳</h1>
    <h2>Hoje é aniversário de ${birthdayToday.name}</h2>
    <button id="btnaniversarioHoje">Vamos Festejar!!!</button>
  `;

    const abaBtn = document.getElementById("btnaniversarioHoje");

    abaBtn.addEventListener("click", () => {
      abaBirthday.style.display = "none";
    });

    aniversario = true;
  }

  if (aniversario) {
    highlight.innerHTML = `
        <div class="highlight-card">
        <h3>🎉 ${next.name}</h3>
        <p>
            Fará ${getAge(next.birthDate)} anos em
            ${formatNextBirthday(next.birthDate)}
        </p>
        </div>
    `;
  } else {
    highlight.innerHTML = `
        <div class="highlight-card">
        <h3>🎉 ${next.name}</h3>
        <p>
            Fará ${getAge(next.birthDate)} anos em
            ${formatNextBirthday(next.birthDate)}
        </p>
        </div>
    `;
  }

  sorted.forEach((person) => {
    const card = document.createElement("div");

    card.classList.add("birthday-card");

    card.innerHTML = `
      <div class="birthday-info">
        <strong>${person.name}</strong>
        <span>
          Fará ${getAge(person.birthDate)} anos em
          ${formatNextBirthday(person.birthDate)}
        </span>
      </div>

      <button class="delete-btn">
        Excluir
      </button>
    `;

    const deleteBtn = card.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", () => {
      deleteBirthday(person.id);
    });

    birthdayList.appendChild(card);
  });
}

getBirthdays(renderBirthdays);
