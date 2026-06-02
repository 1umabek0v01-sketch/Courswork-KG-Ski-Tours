async function sendMessage() {
  const message = document.getElementById("message").value;

  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });

  const data = await res.json();

  document.getElementById("chatBox").innerHTML +=
    "<p><b>Бот:</b> " + data.reply + "</p>";
}