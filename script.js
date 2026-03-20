fetch('apps.json')
.then(res => res.json())
.then(apps => {
  const desktop = document.getElementById('desktop');
  apps.forEach(app => {
    if(app.preinstalled){
      const div = document.createElement('div');
      div.className = 'app';
      div.innerHTML = `<img src="${app.icon}"><br>${app.name}`;
      div.onclick = () => openApp(app);
      desktop.appendChild(div);
    }
  });
});

function openApp(app){
  const win = document.createElement('div');
  win.style.position = 'absolute';
  win.style.top = '50px';
  win.style.left = '50px';
  win.style.width = '600px';
  win.style.height = '400px';
  win.style.background = '#fff';
  win.innerHTML = `
    <div style="background:#333;color:#fff;padding:5px;">
      ${app.name}
      <button onclick="this.parentElement.parentElement.remove()">X</button>
    </div>
    <iframe src="${app.file}" style="width:100%;height:90%;border:none;"></iframe>
  `;
  document.body.appendChild(win);
}
