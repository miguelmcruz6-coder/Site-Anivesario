import { db } from "./firebaseConfig.js";

import {
  ref,
  push,
  onValue,
  remove,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const birthdaysRef = ref(db, "aniversariantes");

export function addBirthday(name, birthDate) {
  push(birthdaysRef, {
    name,
    birthDate,
  });
}

export function getBirthdays(callback) {
  onValue(birthdaysRef, (snapshot) => {
    const data = snapshot.val();

    if (!data) {
      callback([]);
      return;
    }

    const list = Object.entries(data).map(([id, value]) => ({
      id,
      ...value,
    }));

    callback(list);
  });
}

export function deleteBirthday(id) {
  remove(ref(db, `aniversariantes/${id}`));
}
