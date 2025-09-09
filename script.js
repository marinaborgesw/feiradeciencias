function simular() {
  const especie = document.getElementById("especie").value;
  const peso = parseFloat(document.getElementById("peso").value);
  const dose = parseFloat(document.getElementById("dose").value);
  const resultado = document.getElementById("resultado");

  if (isNaN(peso) || isNaN(dose)) {
    resultado.innerHTML = "<p style='color: red;'>Por favor, preencha todos os campos corretamente.</p>";
    return;
  }

  const doseMin = (peso * 0.2).toFixed(1);
  const doseMax = (peso * 1.0).toFixed(1);

  let efeitos = [];

  if (dose <= 0) {
    efeitos.push("⚠️ Sem efeito (dose insuficiente)");
  } else {
    if (dose >= 1) efeitos.push("✅ Redução da dor (efeito analgésico)");
    if (dose >= 2) efeitos.push("✅ Redução da inflamação");
    if (dose >= 3) efeitos.push("✅ Redução da ansiedade e estresse");
    if (dose >= 4) efeitos.push("✅ Controle de convulsões (antiepiléptico)");
    if (dose >= 6) efeitos.push("✅ Melhora do apetite e do sono");
  }

  // Montagem do HTML final com crases
  let html = `
    <h3>🧬 ${especie} com ${peso}kg recebeu ${dose}mg de CBD</h3>
    <p><strong>Dose recomendada:</strong> entre 
      <span style="color:#007e6a">${doseMin}mg</span> e 
      <span style="color:#007e6a">${doseMax}mg</span>
    </p>
    <h4>🧪 Efeitos observados:</h4>
    <ul>
  `;

  efeitos.forEach(efeito => {
    html += `<li>${efeito}</li>`;
  });

  html += "</ul>";

  resultado.innerHTML = html;
}
