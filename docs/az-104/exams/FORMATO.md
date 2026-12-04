# Formato de los exámenes

Un archivo por examen: `exam-01.json`, `exam-02.json`, ..., más `index.json`.
Los exámenes se mantienen tal cual en el banco (numerados desde 1), sin mezclar preguntas, con su orden y numeración.

## index.json
```json
[{"id":1,"title":"Examen 1","file":"exam-01.json","count":50}]
```

## exam-NN.json
```json
{
  "id": 1,
  "title": "Examen 1",
  "source": "url de la página",
  "questions": [
    {
      "n": 1,
      "text": "enunciado",
      "options": [{"key":"A","text":"..."},{"key":"B","text":"..."}],
      "correct": ["B"],
      "multi": false,
      "nota": {"agrees": true, "answer": ["B"], "note": "nota breve en español"},
      "topic": "BigQuery"
    }
  ]
}
```

- `correct`: respuesta(s) del banco, siempre lista. `multi: true` si hay varias.
- `nota.answer`: la respuesta que la explicación considera correcta. Si difiere del banco, `agrees: false` y la nota explica por qué.
- `topic` (opcional): Identidades y gobierno (Entra ID, RBAC, Azure Policy), Almacenamiento, Proceso (VMs, App Service, contenedores), Redes, Supervisión y copias de seguridad, etc.
