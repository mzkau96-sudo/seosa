const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const textDisplay = document.getElementById('text-display');
const choicesContainer = document.getElementById('choices-container');

let currentStage = 0;

// 게임 스토리 데이터 배열 (AI Studio 결과물 연계)
const storyData = [
    {
        stage: 0,
        text: "다섯 번의 전학, 그리고 예기치 못하게 마주해야 했던 환경들. 어린 시절의 나에게 세상은 내가 선택할 수 없는, 그저 정해진 미로와 같았다. 명사의 벽이 앞을 가로막고 있다.",
        choices: [
            { text: "벽 앞에 주저앉는다.", next: 0, alert: "현실에 안주하면 서사는 시작되지 않습니다." },
            { text: "문을 두드리고 먼저 걸어 들어간다.", next: 1 }
        ],
        bgColor: "#2a313d" // 프롤로그의 멜랑콜리한 블루그레이
    },
    {
        stage: 1,
        text: "STAGE 1: 낯선 격전지. 환경은 나를 기다려주지 않았고, 교실은 매번 낯설었다. 하지만 나는 사람을 좋아했고, 세상 속으로 먼저 걸어 들어가고 싶었다.",
        choices: [
            { text: "[동사] 먼저 다가가서 말걸기", next: 2 }
        ],
        bgColor: "#8c7a6b" // warm sunlit yellow/brown
    },
    {
        stage: 2,
        text: "STAGE 2: 푸른 축제. 혼자 걷던 길은 어느새 우리들의 길이 되었다. 학교의 중심에서 작은 변화들을 만들어내며 내 안의 리더십을 깨닫기 시작했다.",
        choices: [
            { text: "[스킬] 학생회 기획하기 발동", next: 3 }
        ],
        bgColor: "#2e3d30" // 딥 그린 위원장 무드
    },
    {
        stage: 3,
        text: "EPILOGUE: 개척자의 방. 주어진 서사를 그저 읽는 사람에 머물지 않고, 우리들의 세상을 직접 기획하고 연출하는 행동하는 기획자. 나는 오늘보다 더 넓은 세상의 서사를 만드는 PD가 되기 위해, 오늘도 나의 동사를 멈추지 않는다.",
        choices: [
            { text: "게임 다시 시작하기", next: 0 }
        ],
        bgColor: "#111111"
    }
];

function drawGame() {
    // 배경 그리기
    ctx.fillStyle = storyData[currentStage].bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 도트 캐릭터 텍스트 대치 대용 (정중앙에 서은우 픽셀 캐릭터 영역 배치)
    ctx.fillStyle = "#d4c5b9";
    ctx.fillRect(canvas.width / 2 - 20, canvas.height / 2 - 40, 40, 80); 
    
    ctx.fillStyle = "#ffffff";
    ctx.font = "20px Arial";
    ctx.textAlign = "center";
    ctx.fillText("서은우 (The Verber)", canvas.width / 2, canvas.height / 2 - 60);

    // 텍스트 및 선택지 출력
    textDisplay.innerText = storyData[currentStage].text;
    choicesContainer.innerHTML = "";
    
    storyData[currentStage].choices.forEach(choice => {
        const button = document.createElement('button');
        button.innerText = choice.text;
        button.classList.add('choice-btn');
        button.addEventListener('click', () => {
            if (choice.alert) {
                alert(choice.alert);
            }
            currentStage = choice.next;
            drawGame();
        });
        choicesContainer.appendChild(button);
    });
}

// 최초 실행
drawGame();
