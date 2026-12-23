# Labnote

스크린샷 중심의 네트워크 랩 노트를 위한 Hugo 테마입니다. Hugo 0.158 이상이 필요합니다.

## 새 랩 쓰기

```
hugo new content labs/ospf-basic
```

`content/labs/ospf-basic/` 폴더에 `index.md`(한국어)와 `index.en.md`(영어)가 생깁니다. 스크린샷은 같은 폴더에 넣으면 두 언어가 함께 씁니다. 영어판을 쓰지 않을 때는 `index.en.md`를 지우세요.

`draft = true`인 글은 `hugo server -D`에서만 보입니다. 공개할 때 두 파일 모두 `false`로 바꿉니다.

## 카테고리

글 위쪽에 적으면 오른쪽 메뉴에 자동으로 생기고, 글 수도 함께 나옵니다.

```
categories = ['Routing']
```

한국어판과 영어판에 같은 이름을 쓰면 언어 버튼이 같은 카테고리로 이어집니다.

## 스크린샷

앞뒤로 빈 줄을 두고 한 줄에 이미지만 쓰면 번호와 설명이 붙고, 누르면 크게 보입니다.

```
![R1의 OSPF 네이버 상태](neighbor.png)
```

이미지 위에 번호를 찍고 설명을 달 수 있습니다. 숫자는 왼쪽 위에서부터의 가로, 세로 위치(%)입니다.

```
{{< shot src="neighbor.png" caption="R1의 네이버 상태" >}}
60,30 | `FULL`이면 정상입니다.
20,45 | 네이버의 라우터 ID입니다.
{{< /shot >}}
```

## 설정과 출력

코드 블록에 장비 이름을 붙일 수 있습니다.

    ```cisco {title="R1"}
    router ospf 1
    ```

알림 상자는 `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`을 씁니다.

```
> [!WARNING]
> 먼저 설정을 저장하세요.
```

## 바꾸기

- 블로그 제목, 소개 문구, 메뉴: 블로그 폴더의 `hugo.toml`
- 색: `assets/css/main.css` 맨 위
- 버튼과 라벨 문구: `i18n/ko.toml`, `i18n/en.toml`

`hugo.toml`의 `wrapStandAloneImageWithinParagraph = false`는 스크린샷 번호와 크게 보기에 필요하니 지우지 마세요.

## 글꼴

Pretendard와 JetBrains Mono를 포함합니다. 둘 다 SIL Open Font License 1.1이며, 라이선스 안내는 `static/fonts/`에 있습니다.
