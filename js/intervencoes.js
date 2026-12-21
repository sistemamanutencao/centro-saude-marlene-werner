/* Histórico de intervenções do Centro de Saúde Marlene Werner. */
let monitorIntervencoes = null;
let intervencoesCarregadas = false;

function carregarIntervencoes() {
  if (!firebaseDb || !usuarioAtual || !["manutencao", "gerencia"].includes(usuarioAtual.perfil)) return;
  const select = document.getElementById("intervencaoAndar");
  if (select && !select.dataset.preenchido) {
    select.innerHTML = ANDARES_MANUTENCAO.map(a => `<option value="${escaparHTML(a)}">${escaparHTML(a)}</option>`).join("");
    select.dataset.preenchido = "1";
  }
  if (intervencoesCarregadas) return;
  intervencoesCarregadas = true;
  monitorIntervencoes = firebaseDb.collection("intervencoes").orderBy("dataISO", "desc").limit(100)
    .onSnapshot(snapshot => {
      const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      renderizarListaIntervencoes(lista);
    }, erro => {
      console.error("Falha ao carregar intervenções:", erro);
      document.getElementById("listaIntervencoes").innerHTML = "<p>Não foi possível carregar os registros. Verifique as regras do Firestore.</p>";
    });
}

function renderizarListaIntervencoes(lista) {
  const destino = document.getElementById("listaIntervencoes");
  if (!destino) return;
  if (!lista.length) { destino.innerHTML = "<p>Nenhuma intervenção registrada.</p>"; return; }
  destino.innerHTML = lista.map(item => `
    <article style="padding:14px;border-bottom:1px solid #e5e7eb">
      <strong>${escaparHTML(item.servico || "Intervenção")}</strong>
      <p>${escaparHTML(item.andar || "")} · ${escaparHTML(item.local || "")}${item.lado && item.lado !== "Não se aplica" ? ` · ${escaparHTML(item.lado)}` : ""}</p>
      <p>${escaparHTML(item.tipoExecucao === "terceirizada" ? "Terceirizada" : "Equipe própria")} — ${escaparHTML(item.executor || "")}${item.empresa ? ` (${escaparHTML(item.empresa)})` : ""}</p>
      <p>${escaparHTML(item.data || "")} ${escaparHTML(item.hora || "")}</p>
      ${item.pecas ? `<p><b>Peças/componentes:</b> ${escaparHTML(item.pecas)}</p>` : ""}
      ${item.observacoes ? `<p>${escaparHTML(item.observacoes)}</p>` : ""}
    </article>`).join("");
}

async function salvarIntervencao(evento) {
  evento.preventDefault();
  if (!firebaseDb || !firebaseAuth?.currentUser || !["manutencao", "gerencia"].includes(usuarioAtual.perfil)) {
    alert("Apenas usuários autorizados da manutenção ou gerência podem registrar intervenções."); return;
  }
  const valor = id => document.getElementById(id)?.value?.trim() || "";
  const dados = {
    andar: valor("intervencaoAndar"), local: valor("intervencaoLocal"), lado: valor("intervencaoLado"),
    tipoExecucao: valor("intervencaoTipo"), executor: valor("intervencaoExecutor"), empresa: valor("intervencaoEmpresa"),
    servico: valor("intervencaoServico"), pecas: valor("intervencaoPecas"), data: valor("intervencaoData"),
    hora: valor("intervencaoHora"), observacoes: valor("intervencaoObs"),
    dataISO: `${valor("intervencaoData")}T${valor("intervencaoHora")}:00`,
    criadoPorUid: firebaseAuth.currentUser.uid, criadoPorNome: usuarioAtual.nome || "", criadoEm: new Date().toISOString()
  };
  if (!dados.andar || !dados.local || !dados.executor || !dados.servico || !dados.data || !dados.hora) return;
  try {
    await firebaseDb.collection("intervencoes").add(dados);
    evento.target.reset();
    alert("Intervenção registrada.");
  } catch (erro) {
    console.error("Erro ao salvar intervenção:", erro);
    alert("Não foi possível salvar. Confira as regras do Firestore e a conexão.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formIntervencao");
  if (form) form.addEventListener("submit", salvarIntervencao);
});

function desconectarMonitorIntervencoes() {
  if (monitorIntervencoes) monitorIntervencoes();
  monitorIntervencoes = null;
  intervencoesCarregadas = false;
}
