document.addEventListener("DOMContentLoaded", loadNotes);

const noteForm = document.getElementById("noteForm");
const noteId = document.getElementById("noteId");
const title = document.getElementById("title");
const content = document.getElementById("content");
const notesList = document.getElementById("notesList");

noteForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const notes = getNotes();
    const newNote = {
        id: noteId.value ? parseInt(noteId.value) : Date.now(),
        title: title.value,
        content: content.value
    };

    if (noteId.value) {
        // Editar nota existente
        const index = notes.findIndex(note => note.id === parseInt(noteId.value));
        notes[index] = newNote;
    } else {
        // Agregar nueva nota
        notes.push(newNote);
    }

    localStorage.setItem("notes", JSON.stringify(notes));
    noteForm.reset();
    loadNotes();
});

function getNotes() {
    return JSON.parse(localStorage.getItem("notes")) || [];
}

function loadNotes() {
    notesList.innerHTML = "";
    const notes = getNotes();

    notes.forEach(note => {
        const noteDiv = document.createElement("div");
        noteDiv.classList.add("note");
        noteDiv.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button onclick="editNote(${note.id})">Editar</button>
            <button onclick="deleteNote(${note.id})">Eliminar</button>
        `;
        notesList.appendChild(noteDiv);
    });
}

function editNote(id) {
    const notes = getNotes();
    const note = notes.find(note => note.id === id);
    noteId.value = note.id;
    title.value = note.title;
    content.value = note.content;
}

function deleteNote(id) {
    const notes = getNotes().filter(note => note.id !== id);
    localStorage.setItem("notes", JSON.stringify(notes));
    loadNotes();
}
