// 이 Mac의 Codex CLI 0.179.0 도움말 기준
window.cliCommands = [
  {
    name: 'codex',
    title: '새 대화 시작',
    description: '현재 폴더에서 대화형 Codex를 시작합니다.',
    group: 'workflow',
    keywords: '코덱스 실행 열기 터미널 시작하기 입문 대화형 새 세션 prompt chat start',
    example: 'codex "이 프로젝트의 폴더 구조와 실행 방법을 설명해 줘."',
    tip: '프로젝트 폴더에서 실행하세요. 첫 요청을 따옴표로 묶어 명령어 뒤에 붙일 수도 있습니다.'
  },
  {
    name: 'codex resume --last',
    title: '마지막 대화 이어가기',
    description: '목록을 거치지 않고 가장 최근 대화를 다시 시작합니다.',
    group: 'workflow',
    keywords: '최근 마지막 복구 이어서 계속 세션 불러오기 재개 대화 기록 히스토리 continue',
    example: 'codex resume --last',
    tip: '터미널을 닫기 직전의 작업을 계속할 때 유용합니다. 여러 대화를 오갔다면 codex resume으로 직접 선택하세요.'
  },
  {
    name: 'codex review --uncommitted',
    title: '커밋 전 코드 리뷰',
    description: '아직 커밋하지 않은 변경 사항과 새 파일을 검토합니다.',
    group: 'git',
    keywords: '깃 깃허브 커밋 전 변경점 점검 버그 코드리뷰 검수 스테이징 git diff staged unstaged untracked',
    example: 'codex review --uncommitted',
    tip: '스테이징한 파일과 아직 스테이징하지 않은 파일, Git이 추적하지 않는 파일까지 검토 범위에 포함합니다.'
  },
  {
    name: 'codex resume',
    title: '이전 대화 선택',
    description: '현재 작업 폴더의 이전 대화를 목록에서 찾아 재개합니다.',
    group: 'workflow',
    keywords: '이어하기 이어서 계속 세션 복원 불러오기 재개 대화 기록 히스토리 history continue',
    example: 'codex resume',
    tip: '목록에 원하는 대화가 없으면 codex resume --all로 다른 폴더의 대화도 확인하세요.'
  },
  {
    name: 'codex --search',
    title: '실시간 웹 검색',
    description: '대화 중에 최신 웹 자료를 검색할 수 있도록 설정합니다.',
    group: 'data',
    keywords: '인터넷 검색 최신 정보 공식 문서 조사 리서치 출처 웹서치 web research online',
    example: 'codex --search "공식 문서에서 Codex CLI의 최근 변경점 세 가지를 찾아 출처와 함께 정리해 줘."',
    tip: '검색 대상을 공식 문서로 한정하고 출처 링크와 작성일을 함께 요청하면 결과를 확인하기 쉽습니다.'
  },
  {
    name: 'codex exec',
    title: '한 번에 작업 요청',
    description: '대화창을 열지 않고 한 번의 요청을 처리한 뒤 종료합니다.',
    group: 'code',
    keywords: '자동화 스크립트 단일 요청 비대화형 일회성 파이프라인 실행 일괄 실행 codex e script automation ci',
    example: 'codex exec "코드를 수정하지 말고 이 저장소의 테스트 방법을 정리해 줘."',
    tip: 'Git 저장소에서 요청 문장을 뒤에 붙여 실행하세요. 문장을 생략하면 표준 입력으로 요청을 받습니다.'
  },
  {
    name: 'codex --sandbox read-only',
    title: '읽기 전용으로 분석',
    description: '셸 명령의 파일 쓰기를 제한한 상태로 대화를 시작합니다.',
    group: 'code',
    keywords: '읽기전용 분석 변경 금지 파일 보호 샌드박스 권한 탐색 점검 read only readonly',
    example: 'codex --sandbox read-only "파일은 수정하지 말고 첫 화면의 데이터 흐름만 설명해 줘."',
    tip: '낯선 코드를 읽거나 수정 계획만 받고 싶을 때 유용합니다. 쓰기 권한을 추가로 요청하면 승인 전에 범위를 확인하세요.'
  },
  {
    name: 'codex app',
    title: '데스크톱 앱 열기',
    description: '현재 폴더를 Codex 데스크톱 앱에서 엽니다.',
    group: 'tools',
    keywords: '맥 맥북 앱 실행 프로젝트 폴더 열기 데스크탑 GUI mac macOS desktop',
    example: 'codex app .',
    tip: '점(.)을 다른 프로젝트 경로로 바꿔도 됩니다. 앱이 설치되어 있지 않으면 설치 프로그램이 열립니다.'
  },
  {
    name: 'codex doctor',
    title: 'Codex 상태 진단',
    description: '설치 상태와 설정, 인증, 실행 환경 문제를 점검합니다.',
    group: 'tools',
    keywords: '오류 해결 문제 진단 설치 설정 인증 장애 먹통 디버깅 연결 점검 troubleshooting health',
    example: 'codex doctor --summary',
    tip: '먼저 --summary로 결과를 훑어보세요. 자세한 진단 내용은 옵션 없이 실행하면 볼 수 있습니다.'
  },
  {
    name: 'codex --help',
    title: '전체 명령어 도움말',
    description: '설치된 버전에서 쓸 수 있는 명령어와 실행 옵션을 표시합니다.',
    group: 'tools',
    keywords: '도움말 가이드 명령어 모음 목록 사용법 전체 보기 옵션 매뉴얼 codex -h usage',
    example: 'codex --help',
    tip: '특정 명령을 자세히 보려면 codex review --help처럼 명령어 뒤에 --help를 붙이세요.'
  },
  {
    name: 'codex fork',
    title: '이전 대화에서 분기',
    description: '선택한 대화의 맥락을 이어받아 새 대화를 만듭니다.',
    group: 'workflow',
    keywords: '포크 다른 방향 복제 복사 분리 실험 브랜치 세션 대안 비교 branch',
    example: 'codex fork',
    tip: '같은 요구사항에서 여러 구현 방법을 비교할 때 유용합니다. 대화를 나눠도 작업 폴더의 파일은 공유할 수 있습니다.'
  },
  {
    name: 'codex fork --last',
    title: '최근 대화에서 분기',
    description: '가장 최근 대화를 바탕으로 바로 새 대화를 시작합니다.',
    group: 'workflow',
    keywords: '최근 세션 복제 마지막 대화 분리 새 아이디어 대안 시안 복사 분기',
    example: 'codex fork --last',
    tip: '첫 번째 기획안을 보존하면서 같은 대화 맥락으로 두 번째 안을 구상할 때 사용하세요.'
  },
  {
    name: 'codex agents',
    title: '여러 세션 전환',
    description: '에이전트 관리 화면에서 여러 세션을 탐색하고 전환합니다.',
    group: 'workflow',
    keywords: '멀티 에이전트 병렬 작업 관리 세션 목록 대화 전환 동시 작업 agent switch',
    example: 'codex agents',
    tip: '개발과 테스트처럼 여러 작업을 동시에 진행할 때 각 세션을 오가며 확인할 수 있습니다.'
  },
  {
    name: 'codex resume --all',
    title: '모든 폴더의 대화 찾기',
    description: '다른 폴더에서 진행한 대화까지 경로와 함께 표시합니다.',
    group: 'workflow',
    keywords: '과거 대화 복구 이전 기록 전체 세션 검색 이어서 재개 다른 프로젝트 경로 history cwd',
    example: 'codex resume --all',
    tip: '대화 제목이 비슷하다면 목록의 작업 폴더 경로를 확인한 뒤 선택하세요.'
  },
  {
    name: 'codex --worktree',
    title: '별도 작업 폴더에서 시작',
    description: '새 Git 워크트리를 만들어 별도의 폴더에서 작업합니다.',
    group: 'git',
    keywords: '깃 저장소 병렬 작업 분리 실험 브랜치 충돌 방지 워크트리 git branch',
    example: 'codex --worktree "현재 코드에서 검색 속도를 개선할 방법을 조사해 줘."',
    tip: '커밋이 있는 Git 저장소에서 사용하세요. 원래 작업 폴더의 미커밋 변경 사항이 필요한 경우 새 폴더에서 먼저 확인하세요.'
  },
  {
    name: 'codex review --base main',
    title: '기준 브랜치와 비교',
    description: 'main 브랜치를 기준으로 현재 작업의 변경 사항을 리뷰합니다.',
    group: 'git',
    keywords: '깃 깃허브 코드리뷰 풀 리퀘스트 병합 검토 차이 비교 변경점 PR merge diff git branch',
    example: 'codex review --base main',
    tip: '풀 리퀘스트를 보내기 전에 main을 실제 병합 대상 브랜치명으로 바꿔 실행하세요.'
  },
  {
    name: 'codex review --commit HEAD',
    title: '최근 커밋 리뷰',
    description: '현재 브랜치의 마지막 커밋이 도입한 변경을 검토합니다.',
    group: 'git',
    keywords: '깃 깃허브 변경분 검토 코드리뷰 이력 회귀 버그 특정 커밋 해시 git log sha',
    example: 'codex review --commit "$(git rev-parse HEAD)"',
    tip: '예시는 Git에서 마지막 커밋의 해시를 가져옵니다. 다른 커밋을 검토할 때는 --commit 뒤에 해당 해시를 넣으세요.'
  },
  {
    name: 'codex --image screen.png',
    title: '화면 캡처로 질문',
    description: '스크린샷이나 시안을 첫 메시지에 첨부해 분석을 요청합니다.',
    group: 'design',
    keywords: '이미지 사진 첨부 스크린샷 캡쳐 화면 오류 디자인 레이아웃 분석 시안 UI UX screenshot codex -i',
    example: 'codex --image screen.png "이 화면에서 가독성을 떨어뜨리는 요소 세 가지를 찾아 줘."',
    tip: 'screen.png를 실제 이미지 파일 경로로 바꾸세요. 공백이 있는 경로는 따옴표로 묶어 주세요.'
  },
  {
    name: 'codex mcp list',
    title: 'MCP 서버 목록',
    description: 'Codex에 등록된 외부 도구 서버의 설정 목록을 확인합니다.',
    group: 'tools',
    keywords: '엠씨피 MCP 서버 연결 연동 목록 외부 도구 설정 플러그인 server tools integrations',
    example: 'codex mcp list',
    tip: '연결하려는 서버가 등록되어 있는지 먼저 확인하세요. 목록에 표시되는 설정값은 외부에 공유하기 전에 점검하세요.'
  },
  {
    name: 'codex plugin list',
    title: '플러그인 목록',
    description: 'Codex에서 사용할 수 있는 플러그인 목록을 확인합니다.',
    group: 'tools',
    keywords: '플러그인 설치 목록 스킬 마켓플레이스 확장 도구 plugins marketplace skills',
    example: 'codex plugin list --available --json',
    tip: '예시는 아직 설치하지 않은 마켓플레이스 플러그인도 JSON 목록에 포함합니다.'
  },
  {
    name: 'codex login status',
    title: '로그인 상태 확인',
    description: '터미널의 Codex가 로그인되어 있는지 확인합니다.',
    group: 'tools',
    keywords: '인증 계정 로그인 상태 확인 오류 접속 연결 auth account signed in',
    example: 'codex login status',
    tip: '터미널에서 인증 오류가 나면 이 명령으로 로그인 상태부터 확인하세요.'
  },
  {
    name: 'codex --version',
    title: '설치 버전 확인',
    description: '현재 터미널이 사용하는 Codex CLI 버전을 표시합니다.',
    group: 'tools',
    keywords: '설치 버전 조회 업데이트 확인 버전 번호 codex -V',
    example: 'codex --version',
    tip: '문서에 나온 옵션이 동작하지 않을 때 버전과 해당 명령의 도움말을 함께 확인하세요.'
  },
  {
    name: 'codex --cd .',
    title: '작업 폴더 지정',
    description: '지정한 디렉터리를 Codex의 작업 기준 경로로 설정합니다.',
    group: 'workflow',
    keywords: '폴더 선택 경로 지정 변경 디렉토리 프로젝트 열기 작업 위치 directory cwd codex -C',
    example: 'codex --cd "$PWD" "이 폴더의 최상위 파일을 용도별로 분류해 줘."',
    tip: '점(.)과 "$PWD"는 현재 폴더를 가리킵니다. 다른 프로젝트를 열려면 해당 경로로 바꾸세요.'
  },
  {
    name: 'codex exec --json',
    title: '실행 기록을 JSONL로 출력',
    description: '실행 중 발생하는 이벤트를 한 줄에 하나씩 JSON으로 출력합니다.',
    group: 'code',
    keywords: '자동화 스크립트 로그 파싱 이벤트 분석 출력 형식 파이프라인 jsonl stdout events ci',
    example: 'codex exec --json "수정 없이 이 저장소의 주요 언어와 프레임워크를 알려 줘."',
    tip: '스크립트에서 진행 단계별 결과를 읽을 때 사용하세요. 각 줄이 독립적인 JSON 객체입니다.'
  },
  {
    name: 'codex exec --ephemeral',
    title: '일회성 세션 실행',
    description: '로컬 디스크에 세션 파일을 남기지 않고 요청을 처리합니다.',
    group: 'workflow',
    keywords: '대화 저장 끄기 임시 세션 일회성 기록 생략 비대화형 자동화 임시 대화 temporary',
    example: 'codex exec --ephemeral "파일을 수정하지 말고 이 저장소의 주요 기능을 세 줄로 요약해 줘."',
    tip: '이 옵션은 로컬 세션 파일 저장만 제어합니다. 작업 파일 변경이나 서비스의 데이터 처리에는 별도 설정이 적용됩니다.'
  },
  {
    name: 'codex resume --include-non-interactive',
    title: '자동화 작업 이어받기',
    description: '대화 선택 목록에 codex exec로 실행한 세션도 포함합니다.',
    group: 'workflow',
    keywords: '비대화형 실행 기록 자동화 후속 작업 스크립트 이어서 세션 다시 열기 exec',
    example: 'codex resume --include-non-interactive',
    tip: '저장된 자동화 작업을 목록에서 골라 결과를 놓고 후속 질문을 이어갈 수 있습니다.'
  },
  {
    name: 'codex doctor --network-only',
    title: '네트워크 연결 진단',
    description: '네트워크 환경과 API 및 웹소켓 연결을 집중 점검합니다.',
    group: 'tools',
    keywords: '접속 오류 연결 끊김 재연결 실패 시간 초과 프록시 장애 인터넷 진단 timeout HTTP WebSocket proxy',
    example: 'codex doctor --network-only --summary',
    tip: '요청이 반복해서 끊길 때 사용하세요. --summary를 빼면 개별 검사 결과를 자세히 볼 수 있습니다.'
  },
  {
    name: 'codex features list',
    title: '기능 활성화 상태',
    description: '기능별 개발 단계와 현재 활성화 여부를 확인합니다.',
    group: 'tools',
    keywords: '실험 기능 플래그 목록 설정 활성화 비활성화 지원 여부 상태 beta experimental flags',
    example: 'codex features list',
    tip: '다른 환경에서 보이던 기능이 현재 터미널에서 보이지 않을 때 설정을 비교해 보세요.'
  },
  {
    name: 'codex --no-alt-screen',
    title: '터미널 스크롤 유지',
    description: '터미널의 기존 스크롤 기록을 유지하며 대화를 시작합니다.',
    group: 'tools',
    keywords: '스크롤백 히스토리 터미널 화면 기록 인라인 tmux zellij scrollback',
    example: 'codex --no-alt-screen',
    tip: '이전 빌드 로그와 Codex 답변을 한 터미널에서 위아래로 오가며 확인하기 좋습니다.'
  },
  {
    name: 'codex completion zsh',
    title: 'zsh 자동 완성 스크립트',
    description: 'zsh에서 Codex 명령을 자동 완성하는 스크립트를 출력합니다.',
    group: 'tools',
    keywords: '맥 macOS 터미널 셸 쉘 탭 자동완성 단축키 bash fish shell autocomplete tab',
    example: 'codex completion zsh',
    tip: '스크립트가 화면에 출력됩니다. 실제 자동 완성을 사용하려면 셸에서 해당 스크립트를 별도로 불러와야 합니다.'
  }
];
