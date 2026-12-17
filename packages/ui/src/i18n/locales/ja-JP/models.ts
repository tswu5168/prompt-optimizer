const messages = {
  "chatgptSubscription": {
    "empty": "利用できるテキストモデルがありません",
    "reauthorize": "もう一度認証",
    "connect": "ChatGPT のサブスクリプションに接続",
    "title": "ChatGPT のサブスクリプション",
    "description": "ChatGPT アカウントに接続して、プランに含まれるテキストモデルを追加します。",
    "continue": "ChatGPT で続行",
    "models": "{count} 個のテキストモデル",
    "unsynced": "接続しました。更新するとモデルを読み込みます。",
    "waiting": "ブラウザーでサインインを完了してください。",
    "refresh": "モデルを更新",
    "switchAccount": "アカウントを切り替え",
    "usage": "使用量を管理",
    "disconnect": "切断",
    "welcome": "選択したモデルは ChatGPT のプランを使用します。使用量は ChatGPT で管理できます。",
    "usingPlan": "ChatGPT のプランを使用中",
    "sessionOnly": "システムの認証情報ストレージを利用できないため、この接続はこのセッションのみ有効です。",
    "permissionRequired": "モデルを読み込むには、ChatGPT のプランへのアクセスを許可してください。",
    "reconnect": "続けるには ChatGPT アカウントに再接続してください。",
    "authorizationFailed": "ChatGPT のサインインを完了できませんでした。",
    "cancelled": "サインインまたはリクエストがキャンセルされました。",
    "catalogFailed": "モデル一覧を更新できませんでした。もう一度お試しください。",
    "modelUnavailable": "このアカウントではこのモデルを利用できなくなりました。",
    "usageLimit": "このアプリでの ChatGPT の使用量の上限に達しました。詳しくは「使用量を管理」を開いてください。",
    "ineligible": "このアカウントまたはワークスペースでは ChatGPT のプランの使用量を利用できません。",
    "usageUnavailable": "ChatGPT のプランの使用量は一時的に利用できません。しばらくしてからもう一度お試しください。",
    "unsupported": "このモデルは要求された機能に対応していません。",
    "incomplete": "応答が完了する前に終了しました。",
    "requestFailed": "ChatGPT へのリクエストに失敗しました。もう一度お試しください。",
    "revocationUnconfirmed": "ローカルで切断しました。リモートでの取り消しは確認できませんでした。"
  },
  "localParameters": {
    "scope": "パラメーターはこの選択にのみ適用されます",
    "reasoning": "推論の強度",
    "default": "既定値",
    "defaultWithValue": "既定値（{value}）",
    "effort": {
      "none": "オフ",
      "minimal": "最小",
      "low": "低",
      "medium": "中",
      "high": "高",
      "xhigh": "非常に高い",
      "max": "最大"
    },
    "title": "モデルのパラメーター",
    "thinking": "思考",
    "more": "パラメーター",
    "moreOptions": "その他のパラメーター…",
    "reset": "既定値に戻す",
    "resetParameter": "継承した値を使用",
    "inherit": "設定値を使用（{value}）",
    "automatic": "自動"
  },
  "localDiscovery": {
    "cliproxyapiApiKeyHint": "CLIProxyAPI で認証が必要な場合は、クライアント API キーを入力してください（管理キーではありません）",
    "apiKeyHint": "{name} で認証が有効な場合は API キーを入力してください",
    "magpieApiKeyHint": "モデルを取得するには Magpie ゲートウェイのキーを入力してください",
    "downloadable": " · ダウンロードが必要",
    "downloading": " · ダウンロード中",
    "found": "検出：",
    "create": "{name} プロバイダーを作成"
  },
  "networkSettings": {
    "title": "ネットワーク設定",
    "description": "テキストモデルと画像モデルの接続方法（モデルの検出、接続テスト、生成を含む）を設定します。",
    "mode": "接続モード",
    "system": "システム設定を使用（既定）",
    "direct": "直接接続",
    "manual": "手動プロキシ",
    "proxyUrl": "HTTP プロキシのアドレス",
    "proxyHint": "例：http://127.0.0.1:7890。このバージョンでは認証なしの HTTP プロキシに対応しています。",
    "advanced": "詳細オプション",
    "bypassRules": "直接接続するアドレス",
    "bypassPlaceholder": "llm.company.com\n*.company.com",
    "bypassHint": "1 行に 1 つのホスト名、最大 100 個。サブドメインには *.company.com を使用します。一致するホストは直接接続され、ローカルやプライベート IP アドレスは既定でプロキシを経由しません。",
    "activeMode": "現在有効：{mode}",
    "localOnly": "このデスクトップでのモデルリクエストにのみ適用されます。更新のダウンロードやクラウドバックアップには影響せず、モデルのバックアップにも含まれません。保存後に再起動すると反映されます。",
    "pendingRestart": "設定を保存しました。反映するにはアプリを再起動してください。現在の接続には以前の設定が使われています。",
    "restartLater": "後で再起動",
    "restartNow": "今すぐ再起動",
    "restartConfirm": "ネットワーク設定を反映するにはアプリを再起動してください。先に現在の編集を終えてください。モデルのリクエスト中は再起動できません。",
    "lastTest": "前回の接続テスト：{route}",
    "routes": {
      "direct": "直接",
      "system-proxy": "システムのプロキシ",
      "manual-proxy": "手動プロキシ",
      "none": "ネットワークリクエストなし"
    },
    "errors": {
      "invalidMode": "有効な接続モードを選択してください。",
      "invalidProxy": "認証情報、パス、クエリパラメーターを含まない有効な HTTP プロキシのアドレスを入力してください。",
      "invalidRules": "1 行に 1 つのホスト名または *.ホスト名 を、最大 100 個まで入力してください。",
      "loadFailed": "ネットワーク設定を読み込めませんでした。このダイアログを閉じてもう一度お試しください。",
      "saveFailed": "ネットワーク設定を保存できませんでした。もう一度お試しください。",
      "restartFailed": "再起動できませんでした。アプリを手動で閉じて開き直してください。",
      "busy": "モデルのリクエストを実行中です。完了してから再起動してください。",
      "restarting": "アプリを再起動中です。しばらくしてからもう一度お試しください。",
      "unsupportedSystemProxy": "システムから対応していないプロキシの種類が返されました。HTTP プロキシを使用するか、システムのプロキシ設定を確認してください。"
    }
  },
  "modelManager": {
    "localProviderHelp": {
      "serviceTitle": "{name} の接続ヘルプ",
      "services": {
        "cliproxyapi": {
          "setup": "先に CLIProxyAPI で上流のアカウントまたはプロバイダーを設定してください。サーバーが起動していても、呼び出せるモデルがあるとは限りません。",
          "auth": "CLIProxyAPI が受け付けるクライアント API キーを入力してください（新しい設定では access.api-keys、古い設定では api-keys）。管理キーや上流アカウントのキーは使用しないでください。クライアント認証が無効な場合は空欄にしてください。",
          "web": "カタログが返すモデル ID を、プレフィックスも含めて完全に選択してください。Web からのアクセスに失敗する場合は、サーバーまたはリバースプロキシの CORS を確認してください。キーを追加しても CORS は解決しません。"
        },
        "litellm": {
          "setup": "LiteLLM Proxy ゲートウェイに接続し、設定済みのモデル名またはエイリアスを使用します。LiteLLM ライブラリをインストールしただけではゲートウェイは起動しません。",
          "auth": "認証が有効な場合は、管理者から割り当てられた LiteLLM の Virtual Key を入力してください。上流プロバイダーのキーはゲートウェイ側に設定します。認証が無効な場合は空欄にしてください。",
          "web": "利用できるモデルはキーの権限とゲートウェイのルートによって決まります。Web からのアクセスに失敗する場合は、ゲートウェイとリバースプロキシがこのページのオリジンを許可しているか確認してください。"
        },
        "llamacpp": {
          "setup": "チャットに対応したモデルで llama-server を起動してください。コマンドラインの llama-cli 自体はこの API を提供しません。",
          "auth": "既定では API キーは不要です。サーバーで --api-key、--api-key-file、または環境変数でキーを設定している場合は、同じ値を入力してください。",
          "web": "カタログを取得する前に、モデルの読み込みが終わるのを待ってください。CORS でページがブロックされる場合は --cors-origins を確認してください。一部のツール／エージェントモードでは、既定で許可されるオリジンが localhost に限定されます。"
        }
      },
      "magpieHint": "ローカルの Magpie ゲートウェイに接続します。Web からのアクセスには有効なゲートウェイキーが必要です。API キーの下のヘルプを展開して作成してください。",
      "ollamaHint": "ローカルの Ollama に接続します。既定では API キーは不要です。モデル一覧を取得する前に Ollama を起動し、モデルをダウンロードしてください。",
      "magpieKeyPlaceholder": "Magpie ゲートウェイのキーのみ（Bearer の接頭辞なし）",
      "ollamaKeyPlaceholder": "ローカルの Ollama では既定で不要です",
      "magpieTitle": "ゲートウェイキーの取得方法",
      "ollamaTitle": "API キーと Web 接続のヘルプ",
      "system": "オペレーティングシステム",
      "powershell": "PowerShell で実行：",
      "terminal": "ターミナルで実行：",
      "copyCommand": "コマンドをコピー",
      "copyFailed": "コピーできませんでした。コマンドを選択して手動でコピーしてください。",
      "magpieIntro": "このコマンドは Prompt Optimizer という名前の新しいゲートウェイキーを作成し、その値を表示します。既存のキーを取得するものではありません。",
      "magpieAfter": "sk-magpie-key-… の値全体を API キーに貼り付けてから、モデルを取得してください。Bearer は付けないでください。プレースホルダーの magpie ではブラウザーからのリクエストは認証されません。",
      "windowsPath": "Windows の既定のインストール先を使用しています。別の場所にインストールした場合は、実際の magpie-cli.exe のパスに置き換えてください。",
      "unixPath": "Magpie がインストールされ、ターミナルで magpie コマンドが使える必要があります。見つからない場合は、実行ファイルの実際のパスを使用してください。",
      "magpieCors": "Web からアクセスする場合は、このページのオリジンを Magpie の許可する Web オリジンにも追加してください。ローカルアクセスでは LAN 共有を有効にする必要はありません。",
      "ollamaAuth": "ローカルの Ollama は既定でキーが不要なため、空欄にしてください。認証付きのリバースプロキシを使用している場合は、そのプロキシが要求するキーを入力してください。",
      "ollamaCors": "Ollama は既定で localhost や 127.0.0.1 などのローカルページのオリジンを許可しています。オンラインのページが CORS でブロックされる場合は、そのオリジンを OLLAMA_ORIGINS に追加し（既存の設定は残す）、Ollama を再起動してください。スキーム、ホスト、ポートを含め、パスは含めません。API キーでは CORS は解決しません。",
      "currentOrigin": "現在のページのオリジン：",
      "docs": "公式ドキュメント"
    },
    "title": "モデル接続",
    "noConnections": "接続はまだありません",
    "videoConnections": "動画",
    "defaultModelValue": "既定のモデル · {model}",
    "textModels": "テキスト",
    "imageModels": "画像",
    "functionModels": "機能ごとの既定値",
    "functions": "既定値",
    "modelList": "接続",
    "testConnection": "接続をテスト",
    "editModel": "接続を編集",
    "deleteModel": "削除",
    "displayName": "接続名",
    "enabled": "有効",
    "enabledStatus": "有効状態",
    "modelKey": "接続 ID",
    "apiUrl": "API URL",
    "apiUrlHint": "例：https://api.example.com/v1。多くのプロバイダーは /v1 で終わるエンドポイントを使用します",
    "apiUrlHintAriaLabel": "API URL のヘルプを表示",
    "defaultModel": "既定のモデル",
    "clickToFetchModels": "矢印をクリックしてモデル一覧を取得",
    "apiKey": "API キー",
    "getApiKey": "API キーを取得",
    "addModel": "接続を追加",
    "addImageModel": "画像の接続を追加",
    "provider": {
      "section": "プロバイダーの設定",
      "label": "プロバイダー",
      "placeholder": "プロバイダーを選択",
      "more": "その他",
      "openaiCompatibleCustomLabel": "OpenAI 互換（カスタム）",
      "openaiHint": "これは OpenAI の公式 API です。独自のベース URL、サードパーティの互換サービス、ローカルモデルを使う場合は「OpenAI 互換（カスタム）」を選択してください。",
      "customApiHint": "独自の OpenAI 互換エンドポイント向けです。ベース URL と独自のモデル名を設定し、リクエスト方式として Chat Completions または Responses を選べます。",
      "dashscopeHint": "DashScope は OpenAI 互換の Chat Completions と Responses の両方の API に対応しています。ここでリクエスト方式を直接切り替えられます。",
      "xiaomiMimoHint": "既定では Xiaomi MiMo Token Plan の中国エンドポイント https://token-plan-cn.xiaomimimo.com/v1 を使用します。サブスクリプション管理に表示されるシンガポールのエンドポイント https://token-plan-sgp.xiaomimimo.com/v1 またはアムステルダムのエンドポイント https://token-plan-ams.xiaomimimo.com/v1 に変更できます。環境変数のプリセットは VITE_MIMO_TOKEN_PLAN_* を使用します。",
      "minimaxHint": "既定のエンドポイントは MiniMax のグローバルな OpenAI 互換 API です。中国本土のユーザーは API URL を https://api.minimaxi.com/v1 に設定してください。ここでは Anthropic 形式の MiniMax エンドポイントは使用しないでください。",
      "chromeBuiltInHint": "現在のブラウザーで Gemini Nano を API URL やキーなしで使用します。初回はダウンロードのクリックが必要な場合があります。利用できる言語とハードウェア要件は Chrome のバージョンによって異なります。このアプリは現在、英語の機能でセッションを作成します。"
    },
    "chromeBuiltIn": {
      "downloadAction": "ローカルモデルをダウンロード／準備",
      "recheckAction": "再確認",
      "preparing": "Chrome のローカルモデルを準備中…",
      "ready": "Chrome のローカルモデルの準備ができました",
      "prepareFailed": "Chrome のローカルモデルを準備できませんでした：{error}",
      "statusWithError": "{status}（{error}）",
      "title": {
        "checking": "Chrome の組み込み AI を確認中",
        "available": "Chrome の組み込み AI の準備ができました",
        "downloadable": "Chrome のローカルモデルのダウンロードが必要です",
        "downloading": "Chrome がローカルモデルをダウンロード中です",
        "unavailable": "この環境には対応していません",
        "api-missing": "このブラウザーは Chrome Prompt API を提供していません"
      },
      "status": {
        "checking": "このブラウザーが Prompt API を提供しているか、ローカルモデルの準備ができているかを確認しています。",
        "available": "API URL やキーなしで使用できます。セッションは現在英語の出力機能を要求します。利用できる言語は Chrome のバージョンによって異なります。",
        "downloadable": "お使いの Chrome はこの機能に対応していますが、ローカルモデルはまだダウンロードされていません。下のボタンをクリックしたときにのみ、Chrome にダウンロードを要求します。",
        "downloading": "Chrome がモデルをダウンロード中です。時間がかかる場合があります。完了すると、このモデルをテストまたは保存できます。",
        "unavailable": "このブラウザー、端末、ユーザープロファイル、または管理ポリシーがこの機能に対応していない可能性があります。ほかのテキストモデルのプロバイダーは引き続き設定できます。",
        "api-missing": "Prompt API に対応したデスクトップ版 Chrome で、HTTPS またはローカルの localhost アドレスから Web アプリを開いてください。デスクトップアプリはインストール済みの Chrome の AI を利用できません。ブラウザーや端末が対応していない場合は、別のモデルを選択してください。"
      }
    },
    "connection": {
      "accountId": "Account ID",
      "requestStyle": "リクエスト方式",
      "requestStyleOptions": {
        "chatCompletions": "Chat Completions",
        "responses": "Responses"
      }
    },
    "customHeaders": {
      "label": "カスタムリクエストヘッダー",
      "namePlaceholder": "ヘッダー名（例：x-auth-token）",
      "valuePlaceholder": "ヘッダーの値",
      "add": "ヘッダーを追加",
      "validationError": "カスタムリクエストヘッダーが正しくありません：{details}",
      "validation": {
        "invalid-name": "ヘッダー名が正しくありません",
        "forbidden-name": "このヘッダーはクライアントまたはブラウザーが管理しているため上書きできません",
        "missing-value": "ヘッダーの値は必須です",
        "invalid-value": "ヘッダーの値はテキスト、数値、真偽値のいずれかにしてください"
      }
    },
    "model": {
      "section": "既定のモデル"
    },
    "advancedParameters": {
      "title": "既定のパラメーター",
      "configuredCount": "{count} 個設定済み",
      "noParamsConfigured": "詳細パラメーターは設定されていません",
      "customParam": "カスタム",
      "advancedTag": "詳細",
      "add": "パラメーターを追加",
      "select": "パラメーターを選択",
      "selectTitle": "詳細パラメーターを追加",
      "custom": "カスタムパラメーター",
      "customKeyPlaceholder": "パラメーター名を入力",
      "customValuePlaceholder": "パラメーターの値を入力",
      "stopSequencesPlaceholder": "停止シーケンスを入力（カンマ区切り）",
      "unitLabel": "単位",
      "currentProvider": "現在のプロバイダー",
      "customProvider": "カスタム",
      "availableParams": "個の利用可能なパラメーター",
      "noAvailableParams": "利用可能なパラメーターなし",
      "validation": {
        "unknownParam": "パラメーターの定義が見つかりません",
        "customKeyRequired": "パラメーター名は必須です",
        "customValueRequired": "パラメーターの値は必須です",
        "duplicateParam": "パラメーターはすでに存在します",
        "dangerousParam": "このパラメーターは危険と判断されるため使用できません",
        "invalidNumber": "有効な数値を入力してください",
        "belowMin": "値は {min} 以上にしてください",
        "aboveMax": "値は {max} 以下にしてください",
        "mustBeInteger": "整数を入力してください"
      },
      "formatJson": "JSON",
      "formatString": "文字列",
      "parsedAsObject": "オブジェクトとして解析しました ✓",
      "invalidJson": "JSON が正しくないため、文字列として送信されます"
    },
    "modelKeyPlaceholder": "モデルのキーを入力",
    "displayNamePlaceholder": "接続名を入力",
    "apiUrlPlaceholder": "https://api.example.com/v1",
    "defaultModelPlaceholder": "モデル名を入力または選択",
    "apiKeyPlaceholder": "API キーを入力（任意）",
    "modelKeyRequired": "モデルのキーは必須です",
    "modelKeyReserved": "接続 ID「{id}」はプロバイダーのプリセット用に予約されています。別の ID を選んでください。",
    "modelKeyAlreadyExists": "モデルのキー「{id}」はすでに存在します。別のキーを選んでください。",
    "modelIdGenerateFailed": "一意のモデル ID を生成できませんでした。もう一度お試しください。",
    "deleteConfirm": "この接続を削除しますか？",
    "testing": "接続をテスト中…",
    "testSuccess": "{provider} への接続に成功しました！",
    "testFailed": "{provider} への接続に失敗しました：{error}",
    "updateSuccess": "更新しました",
    "updateFailed": "更新に失敗しました：{error}",
    "addSuccess": "モデルを追加しました",
    "addFailed": "モデルを追加できませんでした：{error}",
    "createSuccess": "モデルを作成しました",
    "createFailed": "モデルを作成できませんでした：{error}",
    "enableSuccess": "モデルを有効にしました",
    "enableFailed": "モデルを有効にできませんでした：{error}",
    "disableSuccess": "モデルを無効にしました",
    "disableFailed": "モデルを無効にできませんでした：{error}",
    "cloneModel": "複製",
    "cloneSuccess": "接続を複製しました",
    "cloneFailed": "接続を複製できませんでした",
    "deleteSuccess": "モデルを削除しました",
    "deleteFailed": "モデルを削除できませんでした：{error}",
    "toggleFailed": "切り替えに失敗しました：{error}",
    "fetchModelsSuccess": "1 個のモデルを取得しました | {count} 個のモデルを取得しました",
    "loadingModels": "モデルの選択肢を読み込み中…",
    "noModelsAvailable": "利用できるモデルがありません",
    "selectModel": "モデルを選択",
    "fetchModelsFailed": "モデルを取得できませんでした：{error}",
    "fetchModelsFallback": "モデルを取得できませんでした：{error}（既定のモデル {count} 個に切り替えました）",
    "needApiKeyAndBaseUrl": "先に API キーとベース URL を入力してください",
    "needBaseUrl": "先に API URL を入力してください",
    "corsRestrictedTag": "CORS の制限あり",
    "corsRestrictedConfirm": "{provider} にはブラウザーの CORS 制限があるため、Web 版では接続テストに失敗する場合があります。\n\nこれは API キーが無効という意味ではなく、ブラウザーのセキュリティポリシーによりリクエストがブロックされたためです。\nデスクトップアプリを使用するか、このプロバイダーがブラウザーからの直接アクセスに対応していることを確認してください。\n\nテストを続けますか？",
    "errors": {
      "crossOriginConnectionFailed": "クロスオリジンの接続に失敗しました。ネットワーク接続を確認してください",
      "connectionFailed": "接続に失敗しました。API のアドレスとネットワーク接続を確認してください",
      "missingV1Suffix": "API URL の形式が正しくありません。OpenAI 互換 API には「/v1」の接尾辞が必要です",
      "invalidResponseFormat": "API の応答形式に互換性がありません。API サービスが OpenAI 互換の形式を使用しているか確認してください",
      "emptyModelList": "API から空のモデル一覧が返されました。このサービスには利用できるモデルがない可能性があります",
      "apiError": "API エラー：{error}"
    },
    "capabilities": {
      "tools": "ツール呼び出し",
      "reasoning": "推論",
      "vision": "画像認識"
    },
    "disabled": "無効",
    "testConnectionAriaLabel": "{name} への接続をテスト",
    "editModelAriaLabel": "モデル {name} を編集",
    "enableModelAriaLabel": "モデル {name} を有効にする",
    "disableModelAriaLabel": "モデル {name} を無効にする",
    "deleteModelAriaLabel": "モデル {name} を削除",
    "displayNameAriaLabel": "モデルの表示名",
    "apiUrlAriaLabel": "モデルの API URL",
    "defaultModelAriaLabel": "既定のモデル名",
    "apiKeyAriaLabel": "API キー",
    "cancelEditAriaLabel": "モデルの編集をキャンセル",
    "saveEditAriaLabel": "モデルの変更を保存",
    "cancelAddAriaLabel": "モデルの追加をキャンセル",
    "confirmAddAriaLabel": "モデルの追加を確定",
    "quickSetup": {
      "eyebrow": "クイックスタート · 1 ステップ",
      "title": "AI モデルを接続して始めましょう",
      "reasonLlmLabel": "AI による書き直し",
      "reasonLlmText": "AI モデルでプロンプトを書き直し、実際の応答をテストします",
      "reasonLocalLabel": "無料・ローカルのみ",
      "reasonLocalText": "サブスクリプション不要。キーはこのブラウザー内に保存され、プロバイダーを直接呼び出します",
      "providerHint": "おすすめ・高速で低価格",
      "apiKeyLabel": "DeepSeek API キー",
      "apiKeyPlaceholder": "DeepSeek の API キー（sk-...）を貼り付け",
      "getApiKey": "キーを取得",
      "verifyAndEnable": "検証して有効にする",
      "verifying": "検証中…",
      "saveAnyway": "それでも保存して有効にする",
      "otherModels": "別のモデルを使う",
      "otherModelsHint": "OpenAI、Gemini、Ollama など",
      "later": "後で",
      "workflowTitle": "接続すると使える機能",
      "step1Title": "1. AI による書き直し",
      "step1Desc": "大まかなアイデアを、明確で構造化されたプロンプトに変えます",
      "step2Title": "2. A/B 比較",
      "step2Desc": "元のプロンプトと最適化後のプロンプトを並べて実行します",
      "step3Title": "3. 反復と改善",
      "step3Desc": "差分と品質スコアで版を改善します",
      "successMessage": "DeepSeek の準備ができ、自動で選択されました",
      "apiKeyRequired": "DeepSeek の API キーを入力してください",
      "verifyFailed": "検証に失敗しました：{error}"
    }
  },
  "functionModel": {
    "introHint": "テキストの分析と評価は、ここで変更しない限り最適化モデルを使用します。画像の抽出と動画の再現には、下で設定するマルチモーダルモデルが必要です。",
    "currentModel": "モデル：{model}",
    "changeModel": "変更",
    "evaluationModel": "評価モデル",
    "evaluationModelPlaceholder": "既定：グローバルの最適化モデルを使用",
    "evaluationModelUnavailable": "設定された評価モデルは無効化または削除されています。既定の順序で利用可能なモデルが選択されます。",
    "saveFailed": "機能ごとのモデル設定を保存できませんでした。もう一度お試しください",
    "loadFailed": "機能ごとのモデル設定を読み込めませんでした。もう一度お試しください",
    "evaluationModelHint": "プロンプトの品質分析、結果の評価、変数の抽出と生成に使用します。ここで選択したモデルが優先されます。未選択の場合はグローバルの最適化モデルを使用し、それもない場合はテストモデルを使用します。",
    "imageRecognitionModel": "画像認識モデル",
    "videoUnderstandingModel": "動画理解モデル",
    "videoUnderstandingModelHint": "参考動画をプロンプトに変換するテキストモデルを選択します。動画入力への対応はモデルとエンドポイントによって異なります。",
    "videoUnderstandingModelUnavailable": "設定された動画理解モデルは無効化または削除されています。有効にするか、別のモデルを選択してください。",
    "noVideoUnderstandingModel": "先にモデル接続 → 機能ごとの既定値で動画理解モデルを設定してください。",
    "imageRecognitionModelHint": "画像から JSON プロンプトと変数の既定値を抽出するために使用します。個別に設定する必要があります",
    "imageRecognitionModelUnavailable": "設定された画像認識モデルは無効化または削除されています。有効にするか、別のモデルを選択してください。",
    "noImageRecognitionModel": "先にモデル接続 → 機能ごとの既定値で画像認識モデルを設定してください",
    "unsupportedImageRecognitionModel": "現在の画像認識モデルは画像の抽出に対応していません：{provider}"
  },
  "model": {
    "selector": {
      "textGeneration": "テキスト生成",
      "imageGeneration": "画像生成",
      "clear": "選択を解除",
      "useCustom": "「{model}」を使用",
      "followDefault": "既定の最適化モデルに従う",
      "choose": "接続とモデルを選択",
      "search": "接続またはモデルを検索",
      "configuration": "接続",
      "more": "その他のモデル（{count}）",
      "back": "すべての接続に戻る",
      "loading": "モデルを読み込み中…",
      "retry": "モデルを読み込めませんでした。再試行",
      "empty": "一致するモデルがありません",
      "manage": "接続を管理"
    },
    "select": {
      "placeholder": "モデルを選択してください",
      "configure": "モデルを設定",
      "noModels": "接続を追加",
      "noAvailableModels": "利用できるモデルがありません"
    },
    "quickSwitch": {
      "title": "現在のモデルを切り替え",
      "placeholder": "モデルを選択",
      "modelTagTitle": "クリックしてこの設定のモデルを切り替えます",
      "fetchFailed": "オンラインのモデルを取得できませんでした：{error}。ローカルの既定モデルは選択できます。",
      "updateSuccess": "{model} に切り替えました",
      "updateFailed": "モデルを切り替えられませんでした：{error}"
    },
    "manager": {
      "displayName": "例：カスタムモデル",
      "apiUrl": "API URL",
      "defaultModel": "既定のモデル名",
      "modelNamePlaceholder": "例：gpt-3.5-turbo"
    }
  },
  "params": {
    "temperature": {
      "label": "Temperature",
      "description": "ランダム性を調整します。低い値（例：0.2）では出力がより一貫して決定的になり、高い値（例：0.8）ではよりランダムになります。"
    },
    "top_p": {
      "label": "Top P",
      "description": "核サンプリング。確率質量の上位 P に含まれるトークンのみを考慮します。例えば 0.1 は上位 10% の確率質量を構成するトークンのみを考慮します。"
    },
    "max_tokens": {
      "label": "最大トークン数",
      "description": "生成するトークンの最大数です。"
    },
    "presence_penalty": {
      "label": "Presence Penalty",
      "description": "-2.0～2.0 の数値。正の値では、それまでの文章に出現したかどうかに応じて新しいトークンにペナルティを与え、新しい話題に触れやすくなります。"
    },
    "frequency_penalty": {
      "label": "Frequency Penalty",
      "description": "-2.0～2.0 の数値。正の値では、それまでの文章での出現頻度に応じて新しいトークンにペナルティを与え、同じ文をそのまま繰り返しにくくなります。"
    },
    "timeout": {
      "label": "タイムアウト（ms）",
      "description_openai": "OpenAI クライアント接続のリクエストタイムアウト（ミリ秒）。"
    },
    "maxOutputTokens": {
      "label": "最大出力トークン数",
      "description": "1 回の応答でモデルが出力できるトークンの最大数です。"
    },
    "top_k": {
      "label": "Top K",
      "description": "次のトークンの候補を、可能性の高い上位 K 個に絞り込みます。意味の通らないトークンの生成を減らすのに役立ちます。"
    },
    "candidateCount": {
      "label": "候補数",
      "description": "返す生成結果の数です。1～8 の範囲で指定してください。"
    },
    "stopSequences": {
      "label": "停止シーケンス",
      "description": "出現すると出力の生成を停止する文字列です。複数指定する場合はカンマで区切ります。"
    },
    "thinkingBudget": {
      "label": "思考の予算",
      "description": "モデルの思考プロセスに割り当てるトークンの最大数（Gemini 2.5 以降のみ）。範囲：1～8192 トークン。"
    },
    "includeThoughts": {
      "label": "思考を含める",
      "description": "モデルの思考プロセスを応答に含めるかどうか（Gemini 2.5 以降のみ）。有効にすると、モデルの推論の手順を確認できます。"
    },
    "reasoning_effort": {
      "label": "推論の強度",
      "description": "思考モードに対応したモデルの推論の強度を調整します。"
    },
    "deepseek": {
      "thinking_type": {
        "label": "思考モード",
        "description": "DeepSeek の思考モードを調整します。API リクエストでは thinking.type として送信されます。",
        "disabled": "無効",
        "enabled": "有効"
      }
    },
    "tokens": {
      "unit": "トークン"
    },
    "size": {
      "label": "画像サイズ",
      "description": "生成画像の解像度／サイズ（例：1024x1024）"
    },
    "quality": {
      "label": "画質",
      "description": "生成画像の画質：auto（自動）、high（高画質）、medium（中）、low（低画質）"
    },
    "background": {
      "label": "背景の透明度",
      "description": "画像の背景を設定：auto（自動）、transparent（透明）、opaque（不透明）"
    },
    "imageSize": {
      "label": "画像サイズ",
      "description": "生成画像の解像度／サイズ（例：1024x1024）"
    },
    "steps": {
      "label": "ステップ数",
      "description": "拡散／推論のステップ数。多いほど通常は画質が向上しますが、時間がかかります"
    },
    "guidance": {
      "label": "Guidance Scale",
      "description": "プロンプトに従う強さ。値が高いほどプロンプトに忠実になります"
    },
    "cfg": {
      "label": "CFG Scale",
      "description": "プロンプトへの忠実度を調整する Classifier-Free Guidance のスケール（Qwen-Image のみ）"
    },
    "negativePrompt": {
      "label": "ネガティブプロンプト",
      "description": "画像に含めたくない内容やスタイル"
    },
    "responseFormat": {
      "label": "応答形式",
      "description": "返される画像の形式（URL または Base64）"
    },
    "outputFormat": {
      "label": "出力形式",
      "description": "生成画像のファイル形式（PNG、JPEG、WebP など）"
    },
    "watermark": {
      "label": "透かし",
      "description": "生成画像に透かしを入れるかどうか"
    },
    "sequentialGeneration": {
      "label": "連続生成",
      "description": "連続画像生成モードを調整します（対応モデルのみ）"
    },
    "tools": {
      "label": "ツール",
      "description": "5.0 シリーズの拡張ツールの一覧。1 行に 1 つのツール名"
    },
    "seed": {
      "label": "シード",
      "description": "生成結果を制御するランダムシード。同じシードでは同じ出力になります"
    },
    "enable_thinking": {
      "label": "思考を有効にする",
      "description": "複雑な推論タスク向けに思考モードを有効にします（対応モデルのみ）"
    },
    "thinking_budget": {
      "label": "思考の予算",
      "description": "思考プロセスの最大トークン数。推論の長さを制限します"
    },
    "enable_search": {
      "label": "検索を有効にする",
      "description": "リアルタイムの情報を得るためにインターネット検索を有効にします（対応モデルのみ）"
    },
    "max_completion_tokens": {
      "label": "最大補完トークン数",
      "description": "生成するトークンの最大数（推奨、max_tokens の代わり）。範囲：1～1,000,000。"
    },
    "logprobs": {
      "label": "対数確率",
      "description": "応答に出力トークンの対数確率を含めるかどうか。有効にすると、各トークンに対するモデルの確信度を確認できます。"
    },
    "top_logprobs": {
      "label": "上位の対数確率の数",
      "description": "各位置で対数確率とともに返す、可能性の高いトークンの数。範囲：0～20。先に logprobs を有効にする必要があります。"
    },
    "n": {
      "label": "生成数",
      "description": "各入力に対して生成する候補の数。範囲：1～128。注意：複数の結果を生成するとトークンの消費量が増えます。"
    }
  }
};

export default messages;
