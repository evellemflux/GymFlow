const M={
recuperar:{t:'Recuperar acesso',d:'Neste protótipo, você pode simular o pedido de recuperação. Nenhum e-mail será enviado.',i:['Use o e-mail cadastrado na sua conta.'],b:[['Simular envio','sol1']]},
sol1:{t:'Solicitação simulada',d:'Em um produto conectado, você receberia as instruções no e-mail cadastrado. Verifique também a pasta de spam.'},
notif:{t:'Notificações',d:'Você está em dia. Acompanhe seus treinos e seu plano por aqui.',i:['Seu plano de Hipertrofia está disponível em Meus treinos.','Lucas Mendes é seu personal. Acesse o perfil para conhecer e iniciar o acompanhamento.'],b:[['Ver meus treinos','treinos.html']]},
prefnotif:{t:'Preferências de notificações',d:'Escolha quais avisos deseja ver durante esta demonstração.',i:[{tg:'Lembretes de treino'},{tg:'Atualizações do plano'}],b:[['Salvar preferências','salvas']]},
salvas:{t:'Preferências salvas',d:'As escolhas foram aplicadas apenas nesta sessão do protótipo. Nenhum dado foi enviado para um serviço externo.'},
priv:{t:'Privacidade da conta',d:'Gerencie a visibilidade do seu progresso nesta demonstração.',i:[{tg:'Compartilhar progresso'}],b:[['Salvar privacidade','salvas']]},
ajuda:{t:'Como posso ajudar?',d:'Conheça os caminhos principais do GymFlow.',i:['Treinos: consulte sua ficha e os exercícios prescritos.','Seu personal: conheça Lucas Mendes e solicite uma conversa.','Minha conta: confira os dados e as preferências da conta.'],b:[['Falar com meu personal','chat'],['Sair da conta','login.html']]},
avatar:{t:'Seu avatar',d:'Seu avatar atual é usado para identificar você no GymFlow.',b:[['Manter este avatar','x']]},
chat:{t:'Converse com Lucas',d:'Consultoria online a partir de R$ 169/mês. Uma conversa inicial ajuda a entender seus objetivos, sua rotina e o acompanhamento.',i:['Solicitação de demonstração: nenhum agendamento ou mensagem será enviado.'],b:[['Simular solicitação','sol2']]},
sol2:{t:'Solicitação simulada',d:'O fluxo de contato foi concluído na demonstração. Nenhuma conversa foi agendada e nenhuma mensagem foi enviada.'},
evolucao:{t:'Sua evolução',d:'Os números do seu painel, reunidos em um só lugar.',i:['24 treinos concluídos · 70% de frequência no mês','2h 30min de treino · 3 kg de peso perdido']},
conquistas:{t:'Suas conquistas',d:'Continue sua jornada e acompanhe os próximos marcos.',i:['Primeiro treino · 3 dias seguidos · Nível 2','Resistência · Força','Próxima conquista: 25 treinos. Você já concluiu 24.'],b:[['Ver meus treinos','treinos.html']]},
treinoA:{t:'Treino A · Inferiores',d:'45 min · 6 exercícios · Intermediário',i:['Agachamento livre · 4 séries de 12 · 60 s de descanso','Leg press 45° · 3 séries de 12–15 · 60 s de descanso','Cadeira extensora · 3 séries de 15 · 45 s de descanso','Os outros 3 exercícios não estão detalhados no material atual. Consulte seu personal para completar a ficha.'],b:[['Falar com meu personal','chat']]},
treinoB:{t:'Treino B · Superiores',d:'Peito, costas e braços · 50 min · 7 exercícios',i:['O plano foi prescrito pelo personal. Os exercícios deste treino ainda não estão detalhados no material atual.'],b:[['Falar com meu personal','chat']]},
treinoC:{t:'Treino C · Funcional',d:'Corpo todo e condicionamento · 35 min · 5 exercícios',i:['O plano foi prescrito pelo personal. Os exercícios deste treino ainda não estão detalhados no material atual.'],b:[['Falar com meu personal','chat']]},
aval:{t:'Avaliações dos alunos',d:'Lucas Mendes · 4,9 · 38 avaliações',i:['Mariana C. · Aluna há 8 meses<br>“Pela primeira vez consegui manter uma rotina. O Lucas adapta tudo ao meu dia a dia e acompanha minha evolução de perto.”','Rafael S. · Aluno há 1 ano<br>“Treinos bem explicados e acompanhamento de verdade. Hoje treino com muito mais segurança e vejo resultado.”','Estas são as duas avaliações disponíveis no material atual.']},
google:{t:'Acesso com Google',d:'Esta é uma demonstração de navegação. Nenhuma autenticação com o Google será realizada.',b:[['Continuar na demonstração','index.html']]},
confirmar:{t:'Confirmar treino',d:'Confirme para testar o registro do treino. Esta demonstração não altera o Histórico nem as estatísticas.',b:[['Confirmar conclusão','feito']]},
feito:{t:'Conclusão simulada',d:'Você concluiu o fluxo de registro do treino. Esta demonstração não altera seu histórico, suas estatísticas ou seus dados reais.'}};
let from=null;
function fechar(){document.querySelector('.gf-ov')?.remove();from?.focus();from=null}
function abrir(k){const m=M[k];if(!m)return;const keep=from;document.querySelector('.gf-ov')?.remove();from=keep||document.activeElement;
const o=document.createElement('div');o.className='gf-ov';
o.innerHTML=`<div class="gf-md" role="dialog" aria-modal="true" aria-label="${m.t}"><h2>${m.t}</h2><p>${m.d}</p>`+
(m.i||[]).map(x=>typeof x=='string'?`<div class="gf-it">${x}</div>`:`<button class="gf-btn tg" aria-pressed="true">${x.tg}: ativado</button>`).join('')+
(m.b||[]).map(([l,a])=>`<button class="gf-btn" data-a="${a}">${l}</button>`).join('')+`<button class="gf-btn alt" data-a="x">Fechar</button></div>`;
o.addEventListener('click',e=>{const t=e.target.closest('button');
if(e.target===o)return fechar();if(!t)return;
if(t.classList.contains('tg')){const on=t.getAttribute('aria-pressed')!='true';t.setAttribute('aria-pressed',on);t.textContent=t.textContent.split(':')[0]+': '+(on?'ativado':'desativado');return}
const a=t.dataset.a;if(a=='x')fechar();else if(a.endsWith('.html'))location.href=a;else abrir(a)});
document.body.append(o);o.querySelector('.gf-btn:not(.tg)').focus()}
document.addEventListener('keydown',e=>{if(e.key=='Escape')fechar()});
document.addEventListener('click',e=>{const t=e.target.closest('[data-m]');if(t){from=t;abrir(t.dataset.m)}});
const bar=document.getElementById('topbar');
if(bar){const p=document.body.dataset.page,l=[['index','Home'],['treinos','Treinos'],['personal','Seu personal']];
bar.className='top';bar.innerHTML=`<div><a class="logo" href="index.html"><i class="fa-solid fa-dumbbell"></i><span>gymflow<small>PERSONAL</small></span></a><nav aria-label="Principal">${l.map(([f,n])=>`<a href="${f}.html"${p==f?' class="on" aria-current="page"':''}>${n}</a>`).join('')}</nav><button class="ic" data-m="notif" aria-label="Notificações"><i class="fa-regular fa-bell"></i></button><a class="ic" href="configuracoes.html" aria-label="Configurações da conta"><i class="fa-regular fa-user"></i></a></div>`}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x==b));document.querySelectorAll('.panel').forEach(p=>p.hidden=p.id!=b.dataset.tab)});
