import type { StudyGuide } from "./knowledge-base";

const scpDocs = "https://docs.e.samsungsdscloud.com/en/userguide";

export const scpStudyGuides: Partial<Record<string, StudyGuide>> = {
  "virtual-server": {
    sections: [
      {
        title: "가상 서버의 자원 경계",
        description: "서버 타입이 vCore와 메모리의 조합을 결정하고, 이미지는 부팅할 운영체제와 초기 환경을 제공합니다. 블록 볼륨과 네트워크는 별도 자원으로 연결됩니다.",
        bullets: [
          "OS 볼륨과 데이터 볼륨의 역할을 분리하고 서버 삭제 시 각 볼륨의 보존 조건을 확인합니다.",
          "VPC, Subnet, Security Group 및 운영체제 방화벽을 확인해 접속 경로를 검증합니다.",
          "CPU 사용률만으로 병목을 판단하지 않고 메모리, 디스크 지연, 네트워크 사용량을 함께 비교합니다.",
        ],
      },
    ],
    references: [],
  },
  "gpu-server": {
    sections: [
      {
        title: "가속 컴퓨팅 사양과 병목",
        description: "SCP Accelerated Server 개요에서는 GPU를 VM에 패스스루하는 구성을 안내합니다. GPU 종류와 개수는 필요한 연산량, 모델 및 배치의 메모리 요구량을 기준으로 정합니다.",
        bullets: [
          "GPU와 드라이버, CUDA 및 애플리케이션 라이브러리의 호환성을 확인합니다.",
          "GPU 사용률이 낮아도 CPU 전처리, 스토리지 처리량 또는 호스트와 장치 사이의 전송이 병목인지 구분합니다.",
          "장시간 학습 작업은 체크포인트를 별도로 보관하고, 장애 후 복구 시점과 재시작 절차를 검증합니다.",
        ],
      },
    ],
    references: [],
  },
  "bare-metal-server": {
    sections: [
      {
        title: "물리 자원을 직접 사용하는 구성",
        description: "SCP Bare Metal Server는 물리적으로 분리된 CPU, 메모리와 디스크를 제공해 지속적인 고부하나 I/O에 민감한 워크로드에 활용할 수 있습니다.",
        bullets: [
          "물리 서버 사양, VPC 연결 조건 및 Bare Metal용 스토리지의 가용 여부를 먼저 확인합니다.",
          "단일 장비 장애에 대비해 데이터 복제 위치와 네트워크 경로, 예비 용량을 설계합니다.",
          "서버 교체 후 운영체제와 서비스 구성을 재현할 수 있도록 자동화와 복원 검증을 마련합니다.",
        ],
      },
    ],
    references: [],
  },
  "transit-gateway": {
    sections: [
      {
        title: "SCP Transit Gateway로 VPC 연결",
        description: "SCP 가이드에서 Transit Gateway는 여러 VPC와 고객 네트워크를 잇는 연결 허브로 설명합니다. 연결 구간별로 라우팅과 방화벽을 구성할 수 있습니다.",
        bullets: [
          "업무망과 관리망이 서로 통신해야 하는지를 먼저 정의하고 필요한 경로와 정책을 연결별로 구성합니다.",
          "VPC 대역 중복 여부, 각 연결에서 선택하는 라우트, 응답 트래픽의 경로를 함께 확인합니다.",
          "중앙 방화벽을 사용하는 경우 왕복 트래픽이 정책을 검사할 구간을 일관되게 통과하는지 검증합니다.",
        ],
      },
    ],
    references: [{ title: "SCP v2 VPC 가이드의 Transit Gateway", url: `${scpDocs}/networking/vpc/overview/` }],
  },
  "container-registry": {
    sections: [
      {
        title: "이미지 저장소와 배포 경로",
        description: "Registry가 이미지를 보관하고 Repository는 이름별로 이미지 버전을 묶습니다. 태그는 이동할 수 있지만 digest는 이미지 내용으로 결정됩니다.",
        bullets: [
          "CI에 이미지 Push 권한, 실행 환경에 Pull 권한을 부여하고 재현성이 중요하면 배포 버전을 digest로 고정합니다.",
          "SCP 가이드는 public·private 엔드포인트의 접근 제어와 익명 Pull을 결정하는 공개 범위를 별도 옵션으로 다룹니다.",
          "리전 간 복제를 구성할 때 원본 Push와 복제 완료, 배포 환경에서 Pull 가능한 상태를 각각 확인합니다.",
        ],
      },
    ],
    references: [],
  },
  "service-watch": {
    sections: [
      {
        title: "메트릭·로그·이벤트로 장애를 좁히기",
        description: "메트릭으로 이상 발생 시각과 영향을 받은 자원을 찾고, 로그와 리소스 이벤트에서 동일한 시간대의 오류와 변경 이력을 대조합니다.",
        bullets: [
          "기본 수집 지표와 ServiceWatch Agent가 제공하는 상세 지표를 확인합니다. 운영체제와 애플리케이션의 로그는 필요한 수집 대상만 지정합니다.",
          "로그 그룹별 접근 권한과 보관 기간을 설계하고, 장애 분석에 필요한 공통 식별자를 기록합니다.",
          "알림 정책에는 지속 시간과 수신 대상을 정하고, 테스트 이벤트로 담당자에게 실제 전달되는지 확인합니다.",
        ],
      },
    ],
    references: [],
  },
  "ssl-visibility": {
    sections: [
      {
        title: "HTTPS 검사 경로",
        description: "TLS는 전송 구간의 HTTP 내용을 암호화합니다. SSL 가시화는 지정된 구간의 트래픽을 복호화해 IPS나 TMS 같은 검사 장비가 평문을 분석할 수 있게 합니다.",
        bullets: [
          "공공 환경의 SCP 구성 예시에서는 보안존에서 SSL/TLS를 복호화한 트래픽을 고객사 전용 검사 장비로 전달합니다.",
          "클라이언트에 인증서를 제시하는 장비와 검사 이후 다시 TLS를 맺는 구간을 구성도에 표시합니다.",
          "SSL 가시화는 검사 가능한 데이터를 제공하고, 어떤 이벤트를 탐지하거나 차단할지는 연동된 보안 정책이 결정합니다.",
        ],
      },
      {
        title: "구성과 운영 점검",
        description: "TLS 연결 단위로 인증서와 트래픽의 처리 위치를 확인하면 HTTPS 실패 구간을 좁힐 수 있습니다.",
        bullets: [
          "서비스 도메인, 인증서 체인과 만료일, 클라이언트와 서버가 협상하는 TLS 버전을 확인합니다.",
          "복호화된 데이터가 지나는 구간과 열람 권한을 제한하고, 검사 제외가 필요한 트래픽은 별도 정책으로 관리합니다.",
          "인증서 교체 전후에는 클라이언트에서 접속을 검증하고, 검사 장비에서 동일 요청의 이벤트가 관측되는지 확인합니다.",
        ],
      },
    ],
    references: [{ title: "삼성SDS SSL Visibility 상품 구성도", url: "https://cloud.samsungsds.com/serviceportal/assets/pdf/en/Leaflet_SCP_Security_SSL_Visibility_Eng.pdf#page=2" }],
  },
  ips: {
    sections: [
      {
        title: "패킷 검사와 보안존 내 위치",
        description: "IPS는 네트워크 트래픽의 프로토콜과 패턴을 검사합니다. 보안 정책에 따라 일치하는 이벤트를 탐지하거나 대응하며, 탐지에 쓰는 시그니처는 지속적으로 갱신됩니다.",
        bullets: [
          "SCP 상품 구성 예시에서는 인터넷 요청이 DDoS Protection과 Secured Firewall을 거쳐 IPS에 도달합니다.",
          "IPS는 네트워크 침입 탐지를, WAF는 웹 애플리케이션의 HTTP 요청 검사를 담당합니다.",
          "TLS로 암호화된 페이로드를 분석해야 한다면 복호화 위치와 IPS에 전달되는 데이터의 형태를 확인합니다.",
        ],
      },
      {
        title: "이벤트 해석",
        description: "탐지 이벤트와 실제 서비스 영향은 같은 시간대의 다른 계층 로그를 대조해 판단합니다.",
        bullets: [
          "시각, 출발지와 목적지, 서비스 포트, 시그니처, 조치 결과를 함께 기록합니다.",
          "허용과 차단을 구분하고, 같은 요청이 WAF나 서버 로그에도 기록됐는지 확인합니다.",
          "오탐을 조정할 때는 해당 서비스와 패턴에 적용 범위를 제한하고 정상 요청의 재현 결과를 남깁니다.",
        ],
      },
    ],
    references: [{ title: "삼성SDS IPS 상품 가이드", url: "https://www.samsungsds.com/kr/security-ips/ips.html" }],
  },
  waf: {
    sections: [
      {
        title: "웹 요청이 검사되는 지점",
        description: "WAF는 HTTP 계층의 호스트, 경로, 헤더, 요청 본문 등을 정책과 비교합니다. HTTPS 요청을 검사하는 구성에서는 TLS 종료 지점과 인증서가 연결되는 장비를 함께 확인합니다.",
        bullets: [
          "SCP WAF 가이드는 VPC 안 Virtual Server에 WAF 라이선스를 설치하는 구성을 설명합니다. 신청 전에 보호할 서비스와 필요한 서버 사양을 확인합니다.",
          "도메인으로 접속한 요청이 어떤 Load Balancer와 WAF를 지나 애플리케이션으로 전달되는지 정리합니다.",
          "리전과 서비스 유형에 따라 이용 조건과 보안 관제 범위가 달라질 수 있습니다.",
        ],
      },
      {
        title: "정책 변경과 정상 요청 검증",
        description: "정책 변경 후 정상 요청의 응답 코드, WAF 조치, 원본 서버 응답을 함께 확인하면 어느 구간에서 응답했는지 알 수 있습니다.",
        bullets: [
          "차단 이벤트를 호스트, URI와 적용 규칙 기준으로 분류하고 정상 트래픽에서 반복되는 오탐을 찾습니다.",
          "업로드나 API처럼 요청 본문이 큰 기능은 정상 사용 패턴을 검증합니다.",
          "부하 분산 장비와 원본 서버의 헬스 체크, 원본 IP 전달 방식, 인증서 갱신 시 점검 지점을 기록합니다.",
        ],
      },
    ],
    references: [
      { title: "SCP v2 WAF 개요", url: `${scpDocs}/security/webfirewall/overview/` },
      { title: "SCP v2 WAF 신청 가이드", url: `${scpDocs}/security/webfirewall/how_to_guides/` },
    ],
  },
  "secured-vpn": {
    sections: [
      {
        title: "IPsec 터널과 양방향 통신",
        description: "Secured VPN은 고객 네트워크와 SCP 사이에 암호화된 경로를 제공합니다. 사이트 간 연결은 고객 VPN 장비에서 인터넷을 거쳐 SCP 보안존의 Secured VPN으로 들어가 대상 VPC에 도달하는 형태로 이해할 수 있습니다.",
        bullets: [
          "IKE는 피어 인증과 보안 연결을 협상하고, IPsec은 합의된 정책으로 실제 데이터 트래픽을 보호합니다.",
          "양측은 피어 주소와 인증 방식, 암호화 정책, 터널로 보낼 대역에 합의해야 합니다. NAT가 있는 구간에서는 NAT-T 사용 여부도 확인합니다.",
          "SCP v2 콘솔 신청 가이드는 고객 기본 정보와 서비스 구성을 접수하는 절차를 제공합니다. 일반 Networking VPN의 셀프서비스 구성 화면과 구분해 읽습니다.",
        ],
      },
      {
        title: "연결 장애를 좁히는 순서",
        description: "터널을 여는 연결과 터널 안을 지나는 업무 트래픽은 서로 다른 단계입니다. 앞 단계의 확인 결과를 다음 단계의 판단 근거로 사용합니다.",
        bullets: [
          "① 피어 도달성: 연결을 시작하는 장비와 공인 피어 주소를 확인하고, NAT 구성에 맞춰 IKE/NAT-T 트래픽이 양측 방화벽에 관측되는지 봅니다.",
          "② 협상: 연결 요청이 도달했다면 양측 VPN 로그에서 IKE 인증 및 IPsec 협상 상태를 확인하고 대역과 정책이 일치하는지 대조합니다.",
          "③ 내부 통신: 터널이 올라오면 양방향 라우팅, 암호화 대상 대역, 방화벽과 Security Group, 목적지 애플리케이션 포트를 순서대로 확인합니다.",
          "④ 검증: 같은 출발지와 목적지로 연결을 확인하고, 해당 시간대 터널 트래픽 카운터와 정책 로그를 비교합니다.",
        ],
      },
    ],
    references: [
      { title: "SCP v2 Secured VPN 신청 가이드", url: `${scpDocs}/security/secured_vpn/how_to_guides/` },
      { title: "삼성SDS Secured VPN 상품 구성도", url: "https://www.samsungsds.com/kr/security-securedvpn/securedvpn.html" },
    ],
  },
  "ddos-protection": {
    sections: [
      {
        title: "가용성 보호와 탐지 기준",
        description: "대량 트래픽 공격은 회선 대역폭, 장비의 패킷 처리량, 연결 상태를 저장하는 자원을 소진시킬 수 있습니다. SCP 상품 구성 예시에서는 DDoS 탐지와 방어가 보안존 앞단에 위치합니다.",
        bullets: [
          "대역폭과 초당 패킷 수, 초당 연결 수를 함께 보면 서로 다른 자원이 포화되는 상황을 구분할 수 있습니다.",
          "정상 트래픽 기준선을 시간대별로 확보하고 행사나 배치 작업 등 예정된 부하 증가를 기록합니다.",
          "이벤트 시각과 보호 대상 IP를 기준으로 방어 로그, Load Balancer 지표, 서비스 지연 및 오류율을 함께 확인합니다.",
        ],
      },
    ],
    references: [{ title: "SCP v2 DDoS Protection 신청 가이드", url: `${scpDocs}/security/ddosprotection/how_to_guides/` }],
  },
  "secured-firewall": {
    sections: [
      {
        title: "보안존과 워크로드의 경계",
        description: "Secured Firewall은 SCP 보안존의 차세대 방화벽 서비스입니다. 서버 포트에 적용하는 Security Group과 별도로 네트워크 경계의 통신 정책을 다룹니다.",
        bullets: [
          "허용 정책을 설계하기 전에 출발지, 목적지, 프로토콜과 포트, 서비스 경로를 통신 명세로 정리합니다.",
          "NAT가 있으면 구간에 따라 방화벽이 관측하는 주소가 달라집니다. 로그에 나타나는 주소와 정책의 매칭 기준을 확인합니다.",
          "정책 변경 후에는 허용해야 하는 요청과 여전히 차단해야 하는 요청을 각각 검증합니다.",
        ],
      },
    ],
    references: [{ title: "SCP v2 Secured Firewall 개요", url: `${scpDocs}/security/secured_firewall/overview/` }],
  },
  "certificate-manager": {
    sections: [
      {
        title: "인증서 등록부터 갱신까지",
        description: "TLS 인증서는 서비스 이름을 공개키와 연결합니다. 클라이언트는 호스트 이름과 유효 기간, 신뢰할 수 있는 인증서 체인을 확인합니다.",
        bullets: [
          "SCP Certificate Manager에 인증서를 등록하고, TLS를 종료하는 서비스에 연결되는 인증서를 확인합니다.",
          "인증서와 개인 키가 한 쌍인지, 중간 인증서 체인이 필요한지 확인한 뒤 교체합니다.",
          "갱신 시 새 인증서 등록, 사용 리소스에 반영, 외부에서의 접속 검증을 별도 단계로 관리합니다.",
        ],
      },
    ],
    references: [{ title: "SCP v2 Certificate Manager 등록 가이드", url: `${scpDocs}/security/certificate_manager/how_to_guides/` }],
  },
  "key-management": {
    sections: [
      {
        title: "암호화 키와 접근 제어",
        description: "키 관리 서비스는 키의 생성, 사용 권한과 수명 주기를 중앙에서 관리합니다. 봉투 암호화에서는 데이터 키로 데이터를 암호화하고, 관리 키는 데이터 키를 보호하는 데 사용합니다.",
        bullets: [
          "서비스가 관리하는 키를 사용할지, 운영자가 직접 정책과 수명 주기를 관리하는 키가 필요한지 확인합니다.",
          "키 관리자와 암호화·복호화 사용 권한을 분리하고 사용 이력을 추적합니다.",
          "키를 교체하거나 비활성화하기 전에 기존 데이터와 백업을 복호화할 수 있는지 확인합니다.",
        ],
      },
    ],
    references: [{ title: "SCP v2 KMS 플랫폼 관리 키 가이드", url: `${scpDocs}/security/kms/how_to_guides/scp_managed_keys/` }],
  },
  "secrets-manager": {
    sections: [
      {
        title: "비밀 값과 버전 관리",
        description: "SCP Secrets Manager는 민감한 값을 Secret 단위로 보관합니다. 버전은 변경 이력을 남기고 라벨은 사용할 버전을 지정하는 데 활용할 수 있습니다.",
        bullets: [
          "애플리케이션 실행 권한에 필요한 Secret 읽기만 허용하고, 소스 코드와 배포 로그에 값이 남지 않게 합니다.",
          "자격 증명 교체 때 새 버전 발급, 애플리케이션 반영, 정상 동작 검증, 이전 값 폐기 순서를 정합니다.",
          "Secret을 복구해야 하는 상황을 고려해 권한 변경 및 삭제 절차를 검토합니다.",
        ],
      },
    ],
    references: [{ title: "SCP v2 Secrets Manager 개요", url: `${scpDocs}/security/secrets_manager/overview/` }],
  },
  "secret-vault": {
    sections: [
      {
        title: "토큰과 Secret 수명 주기",
        description: "SCP Secret Vault의 Secret과 Token은 접근 범위를 구성하는 요소입니다. 클라이언트에 필요한 범위와 기간의 권한을 부여하는 방식으로 설계합니다.",
        bullets: [
          "발급받는 주체, 접근할 Secret, 만료 시각과 회수 담당자를 구분해 기록합니다.",
          "토큰 만료 전 정상 갱신과 강제 회수 후 접근 거부를 각각 검증합니다.",
          "토큰 자체도 자격 증명이므로 애플리케이션 로그와 화면에 노출하지 않도록 관리합니다.",
        ],
      },
    ],
    references: [{ title: "SCP v2 Secret Vault 개요", url: `${scpDocs}/security/secret_vault/overview/` }],
  },
  singleid: {
    sections: [
      {
        title: "사용자 인증과 권한 부여",
        description: "통합 인증 환경에서는 사용자 신원을 확인하는 과정과 서비스별 사용 권한을 부여하는 과정을 구분합니다.",
        bullets: [
          "접속 장애를 조사할 때 사용자의 계정 상태, 인증 성공 여부, 서비스 할당과 권한을 순서대로 확인합니다.",
          "입사·이동·퇴사 시점에 계정과 권한을 변경하는 흐름을 정하고, 서비스별 관리 권한을 최소화합니다.",
          "연동 변경 후에는 로그인 성공, 권한 변경 반영, 기존 접근 권한 회수를 각각 검증합니다.",
        ],
      },
    ],
    references: [{ title: "SCP v2 SingleID 개요", url: `${scpDocs}/security/single_id/overview/` }],
  },
  "config-inspection": {
    sections: [
      {
        title: "구성 진단과 개선 주기",
        description: "Config Inspection은 SCP에 맞춘 점검 항목으로 계정, 네트워크, 리소스, 모니터링과 로깅 관련 설정을 검사하고 결과를 보고서로 제공합니다.",
        bullets: [
          "감사 범위와 점검 대상 계정을 확정한 뒤 결과에 영향을 받는 리소스 및 설정 값을 확인합니다.",
          "권고 조치와 서비스 영향도를 검토해 우선순위를 정하고, 예외가 필요하면 사유와 종료 시점을 기록합니다.",
          "설정 변경 후 다시 진단해 같은 항목이 해소됐는지 확인하고 반복되는 문제는 배포 절차에서 예방합니다.",
        ],
      },
    ],
    references: [{ title: "삼성SDS Config Inspection 상품 가이드", url: "https://www.samsungsds.com/en/security-config-inspection/config-inspection.html" }],
  },
  "log-transmission": {
    sections: [
      {
        title: "보안 이벤트의 중앙 수집",
        description: "SCP Log Transmission은 방화벽, IPS, DDoS 장비의 이벤트를 수집해 고객이 관제하는 시스템으로 전달하는 데 사용합니다.",
        bullets: [
          "어떤 장비의 이벤트를 수집할지 정하고 전달 목적지 및 연결 요구 사항을 확인합니다. SCP 가이드는 안전한 전송을 위한 VPN 연결을 안내합니다.",
          "장비와 수집기 사이의 시간대, 수집 지연, 이벤트 식별자, 저장 권한과 보존 기간을 맞춥니다.",
          "장애 시 실제 이벤트가 발생했는지부터 확인하고 수집, 전송, 파싱, 검색 가능 상태까지 순서대로 확인합니다.",
        ],
      },
    ],
    references: [{ title: "SCP v2 Log Transmission 개요", url: `${scpDocs}/security/log_transmission/overview/` }],
  },
  fpms: {
    sections: [
      {
        title: "정책 변경 이력과 장비 반영",
        description: "FPMS는 등록된 방화벽을 기준으로 정책 운영을 관리합니다. 변경 요청의 상태와 장비에 실제 적용된 규칙을 함께 확인합니다.",
        bullets: [
          "방화벽을 등록하고 관리할 장비와 작업 그룹을 확인합니다.",
          "출발지·목적지·서비스, 변경 사유, 적용 기간을 기록하고 기존 정책에 미치는 영향을 검토합니다.",
          "변경 적용 후 룰셋과 정상 요청을 확인하고 만료 예정이거나 사용하지 않는 허용 정책을 정기적으로 검토합니다.",
        ],
      },
    ],
    references: [{ title: "SCP v2 FPMS 정책 관리 가이드", url: `${scpDocs}/security/fpms/how_to_guides/fpms_manuals/fpms_menu_guide/policy_management/` }],
  },
  "endpoint-security-suite": {
    sections: [
      {
        title: "보호 대상과 정책 상태",
        description: "엔드포인트 보안 서비스는 서버 등 보호 대상의 상태와 이벤트를 중앙에서 관리해 네트워크 장비에서 보기 어려운 단말 동작을 관찰합니다.",
        bullets: [
          "보호 대상 목록과 관리 화면에 나타나는 단말 목록을 대조하고 에이전트 연결 상태를 확인합니다.",
          "대상 그룹별 정책과 예외 범위를 관리하며, 먼저 제한된 환경에서 운영 영향을 확인합니다.",
          "이벤트 조사 시 호스트, 프로세스, 발생 시각과 조치 상태를 기록하고 네트워크 보안 이벤트와 대조합니다.",
        ],
      },
    ],
    references: [{ title: "삼성SDS Endpoint Security Suite 상품 가이드", url: "https://cloud.samsungsds.com/serviceportal/services/security/endpointSS.html" }],
  },
};
