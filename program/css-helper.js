// tooltipがマウスの場所＆適切な位置に表示できるように補助
const desktopsizeY = window.innerHeight;
const desktopsizeX = window.innerWidth;
let mouse_x = 0;
let mouse_y = 0;
function tooltip_position (){
    console.log(desktopsizeY);
    const desktop_under_area = desktopsizeY - 60;
    console.log(desktop_under_area);

    window.addEventListener('mousemove', (now) => {
        // 座標を取得、代入
        mouse_x = now.clientX;
        mouse_y = now.clientY;
       // ::rootのcssカスタムプロパティを変更
        document.documentElement.style.setProperty('--mouse-x', mouse_x);
        document.documentElement.style.setProperty('--mouse-y', mouse_y);

        if (mouse_y > desktop_under_area){
            document.documentElement.style.setProperty('--UpOrUnder', '-15px')
        }
        else{
            document.documentElement.style.setProperty('--UpOrUnder', '45px')
        }
    });
}
tooltip_position();

function YesOrNo(title , text , yesName , noName){
  const html =  `
  <div class="QuestionCade">
    <h2>${title}</h2>
    <p>${text}</p>
    <button class="btn-QuestionDo">${yesName}</button>
    <button class="btn-QuestionCancel" onclick="OverlayIsNone(); const css = document.querySelector('.QuestionCade'); css.style.display = 'none';">${noName}</button>
  </div>
  `;
  const YesOrNoData = document.getElementById('QuestionYesOrNo');/* <div id="YesOrNo"></div>に表示 */
  YesOrNoData.innerHTML = html;
}
