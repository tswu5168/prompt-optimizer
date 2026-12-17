const messages = {
  "imageMode": {
    "text2image": "テキストから画像",
    "image2image": "画像から画像",
    "multiimage": "複数画像",
    "text2imageDescription": "テキストの説明から画像を生成します",
    "image2imageDescription": "既存の画像をもとに編集します",
    "multiimageDescription": "複数の入力画像とプロンプトから生成します",
    "uploadRequired": "画像から画像モードでは、先に参考画像をアップロードする必要があります"
  },
  "imageWorkspace": {
    "usage": {
      "tokens": "トークン使用量",
      "promptTokens": "プロンプトのトークン",
      "imageTokens": "画像のトークン",
      "totalTokens": "全トークン",
      "input": "入力",
      "output": "出力",
      "image": "画像",
      "aspect": "比率",
      "tier": "料金プラン",
      "thinkingTokens": "思考トークン",
      "inference": "推論"
    },
    "input": {
      "originalPrompt": "元のプロンプト",
      "originalPromptPlaceholder": "最適化する画像生成プロンプトを入力",
      "multiImagePromptPlaceholder": "画像 1／画像 2／画像 3 を使って、画像どうしの関係と生成の目的を記述してください",
      "image": "画像",
      "imageAlt": "画像 {index}",
      "imageLabel": "画像 {index}",
      "removeImageAriaLabel": "画像 {index} を削除",
      "reorderImageAriaLabel": "ドラッグして画像 {index} を並べ替え",
      "multiImageHint": "カードをドラッグして、画像 1／画像 2／画像 3 の意味上の順序を決めます",
      "multiImageMinHint": "複数画像の生成を始めるには、画像をもう 1 枚追加してください",
      "multiImageReadyHint": "複数画像の生成を始める前に、画像を 2 枚以上アップロードしてください",
      "selectImage": "選択",
      "replaceImage": "置き換え",
      "replaceImageAriaLabel": "画像を置き換え",
      "requestSize": "{count} 枚の画像 · API への推定アップロード量 {size}",
      "requestSizeWillCompress": "{count} 枚の画像 · API への推定アップロード量 {size} · 最適化前に約 {limit} に圧縮されます",
      "optimizeTemplate": "最適化テンプレート",
      "templatePlaceholder": "テンプレートを選択してください",
      "textModel": "テキストモデル",
      "modelPlaceholder": "モデルを選択",
      "optimizing": "最適化中…",
      "cancelOptimization": "最適化をキャンセル",
      "optimizationCancelled": "最適化をキャンセルしました",
      "firstTokenTimeout": "90 秒以内にモデルから内容が返されませんでした。ネットワークとモデルの機能を確認してから再試行してください。",
      "totalTimeout": "最適化が 3 分を超えたため停止しました。途中までの出力は保持されています。",
      "optimizePrompt": "プロンプトを最適化",
      "extractFromImage": "参考画像",
      "extracting": "抽出中",
      "extractCompleted": "画像の抽出が完了しました",
      "extractCompletedWithVariables": "画像の抽出が完了し、ローカル変数を {count} 個初期化しました",
      "extractFailed": "画像の抽出に失敗しました"
    },
    "referenceImage": {
      "pickHint": "参考画像を選択、ドロップ、または貼り付け",
      "analyzing": "参考画像を分析中…",
      "generate": "プロンプトを生成",
      "replicateAction": "再現",
      "replicateActionDescription": "参考画像から再利用できるプロンプトを生成し、現在のプロンプトを置き換えます",
      "styleLearnAction": "スタイル学習",
      "styleLearnActionDescription": "現在の被写体を保ったまま、参考画像のスタイル、構図、色を取り入れて現在のプロンプトを更新します",
      "styleLearnDisabledHint": "先に生成したい内容を入力してください",
      "processingStatus": "処理中",
      "readyStatus": "準備完了",
      "errorStatus": "失敗",
      "resultTitle": "参考結果",
      "thumbnailAlt": "参考のサムネイル",
      "generatedPrompt": "生成されたプロンプト",
      "variablePreview": "抽出された変数",
      "noVariables": "まだ変数は抽出されていません",
      "applyToPrompt": "現在のプロンプトに適用",
      "applySuccess": "現在のプロンプトを更新しました"
    },
    "generation": {
      "imageModel": "画像モデル",
      "imageModelPlaceholder": "画像モデルを選択してください",
      "compareMode": "比較モード",
      "generating": "生成中…",
      "generateImage": "画像を生成",
      "processing": "処理中",
      "validationFailed": "選択した設定／モデルはこの操作に対応していません",
      "generateFailed": "画像の生成に失敗しました",
      "missingRequiredFields": "画像モデルを選択し（モデル接続 → 画像 で追加）、有効なプロンプトを入力してください",
      "missingVariables": "未定義または空の変数：{vars}",
      "forbiddenTemplateSyntax": "エスケープされない Mustache 構文（三重の波かっこやアンパサンドのタグなど）には対応していません。通常の変数プレースホルダーを使用してください。",
      "inputImageRequired": "入力画像をアップロードしてください（画像から画像では必須）",
      "multiImageUnsupported": "このモデルは複数画像の入力に対応していません。複数画像に対応した画像モデルに切り替えてください。",
      "generationCompleted": "画像の生成が完了しました"
    },
    "results": {
      "originalPromptResult": "元のプロンプト",
      "optimizedPromptResult": "最適化後のプロンプト",
      "testResult": "テスト結果",
      "download": "ダウンロード",
      "downloadFailed": "ダウンロードに失敗しました",
      "copyBase64": "Base64 をコピー",
      "copyText": "テキストをコピー",
      "copySuccess": "コピーしました",
      "copyError": "コピーに失敗しました",
      "textOutput": "テキスト出力",
      "noOriginalResult": "元の結果はありません",
      "noOptimizedResult": "最適化後の結果はありません",
      "noGenerationResult": "生成結果はありません",
      "noImageModelTitle": "画像モデルが設定されていません",
      "noImageModelDescription": "画像の生成には、テキストモデルとは別に画像モデルの設定が必要です。",
      "configureImageModel": "画像モデルを設定"
    },
    "upload": {
      "title": "参考画像をアップロード",
      "dragText": "クリックまたはドラッグして画像をアップロード",
      "dropToUpload": "ドロップしてアップロード",
      "fileRequirements": "50MB までの PNG／JPEG に対応。大きな画像は自動で調整されます",
      "uploadFailed": "アップロードに失敗しました",
      "uploadSuccess": "アップロードしました",
      "preparedSuccess": "モデルとの互換性のため画像を調整しました：{before} → {after}",
      "preparedBatchSuccess": "モデルとの互換性のため {count} 枚の画像を調整しました",
      "batchBudgetApplied": "このリクエストのため参考画像を圧縮しました。推定アップロード量は {size} です。",
      "processingFailed": "画像の調整に失敗しました。小さい画像でお試しください。",
      "confirmTitle": "画像の処理を確認",
      "confirmDescription": "モデルの入力制限に合わせるため、{count} 枚の画像のサイズ変更または再エンコードを行います。処理後のファイルサイズがわずかに増える場合があります。",
      "confirmItem": "{name}：{beforeSize}、{beforeDimensions} → {afterSize}、{afterDimensions}",
      "confirmAction": "処理して続行",
      "fileTypeNotSupported": "PNG／JPEG のみ対応しています",
      "fileTooLarge": "選択できる画像は 50MB までです",
      "readFailed": "ファイルを読み込めませんでした。もう一度お試しください"
    }
  },
  "image": {
    "capability": {
      "text2image": "テキストから画像",
      "image2image": "画像から画像",
      "multiImage": "複数画像",
      "highResolution": "高解像度"
    },
    "step": {
      "basic": "基本情報",
      "provider": "プロバイダーの選択",
      "connection": "接続設定",
      "model": "モデルの選択",
      "parameters": "パラメーター設定"
    },
    "config": {
      "basic": {
        "title": "基本設定"
      },
      "name": {
        "label": "設定名",
        "placeholder": "設定名を入力してください"
      },
      "displayName": {
        "label": "接続名",
        "placeholder": "接続名を入力"
      },
      "enabled": {
        "label": "有効状態"
      },
      "enabledStatus": {
        "label": "有効状態"
      },
      "updateSuccess": "設定を更新しました",
      "createSuccess": "設定を作成しました",
      "saveFailed": "設定を保存できませんでした",
      "loadFailed": "設定を読み込めませんでした"
    },
    "provider": {
      "title": "プロバイダーの選択",
      "section": "プロバイダーの設定",
      "label": "画像プロバイダー",
      "placeholder": "プロバイダーを選択してください",
      "loadFailed": "プロバイダーを読み込めませんでした"
    },
    "connection": {
      "title": "接続設定",
      "test": "接続をテスト",
      "testing": "接続をテスト中…",
      "testSuccess": "機能テストに成功しました",
      "testFailed": "接続テストに失敗しました",
      "testError": "接続テストでエラーが発生しました",
      "functionTestTextToImage": "テキストから画像のテスト",
      "functionTestImageToImage": "画像から画像のテスト",
      "testImagePreview": "テスト画像のプレビュー",
      "downloadSuccess": "画像をダウンロードしました",
      "downloadFailed": "画像のダウンロードに失敗しました",
      "apiKey": {
        "label": "API キー",
        "description": "認証キー",
        "placeholder": "API キーを入力"
      },
      "baseURL": {
        "label": "API ベース URL",
        "description": "サービスエンドポイントのベース URL",
        "placeholder": "https://api.example.com/v1"
      },
      "accountId": {
        "label": "Account ID",
        "description": "Cloudflare のアカウント ID",
        "placeholder": "Cloudflare の Account ID を入力"
      },
      "organization": {
        "label": "組織（任意）",
        "description": "該当する場合は OpenAI の組織 ID",
        "placeholder": "org_xxx"
      },
      "validation": {
        "missing": "必須項目がありません：{fields}",
        "invalidType": "{field} は {expected} である必要がありますが、{actual} でした"
      }
    },
    "model": {
      "section": "既定のモデル",
      "label": "モデル",
      "placeholder": "モデルを選択してください",
      "loading": "モデルを読み込み中…",
      "refreshTooltip": "モデル一覧を更新",
      "refreshDisabledTooltip": {
        "dynamicNotSupported": "現在のプロバイダーはモデルの動的読み込みに対応していません",
        "connectionRequired": "モデルを更新するには有効な接続設定が必要です"
      },
      "refreshSuccess": "モデル一覧を更新しました",
      "refreshError": "モデル一覧を更新できませんでした",
      "selectRequired": "テストするモデルを選択してください",
      "count": "{count} 個のモデル",
      "capabilities": "機能",
      "empty": "画像の接続はまだありません。モデル接続 → 画像 で追加してください",
      "addFirst": "画像の接続を追加",
      "staticLoaded": "静的モデルを読み込みました",
      "noStaticModels": "静的モデルはありません",
      "staticLoadFailed": "静的モデルを読み込めませんでした",
      "dynamicLoaded": "動的モデルを読み込みました",
      "dynamicFailed": "動的モデルを読み込めなかったため、静的な一覧に切り替えました",
      "connectionRequired": "先に接続を入力して検証してください",
      "refreshFailed": "モデルを更新できませんでした",
      "quickSwitch": {
        "title": "現在の画像モデルを切り替え",
        "placeholder": "画像モデルを選択",
        "modelTagTitle": "クリックしてこの画像設定のモデルを切り替えます",
        "fetchFailed": "オンラインの画像モデルを取得できませんでした：{error}。ローカルの既定モデルは選択できます。",
        "updateSuccess": "{model} に切り替えました",
        "updateFailed": "画像モデルを切り替えられませんでした：{error}"
      }
    },
    "parameters": {
      "noParameters": "このモデルには設定できるパラメーターがありません",
      "advancedConfig": "詳細なパラメーター設定",
      "advancedConfigDescription": "任意。モデルの既定のパラメーターを上書きするために使用します"
    },
    "params": {
      "outputFormat": {
        "label": "出力形式",
        "description": "出力形式を選択するか、モデルの既定値を使用します",
        "png": "PNG 画像",
        "gif": "アニメーション GIF"
      },
      "frameCount": {
        "label": "GIF のフレーム数",
        "description": "任意、2～16 フレーム。未設定の場合はモデルの既定値（通常 9 フレーム）を使用します"
      },
      "frameDuration": {
        "label": "GIF のフレーム間隔（ms）",
        "description": "任意。値が小さいほど速く再生されます。未設定の場合はモデルの既定値（通常 1 フレームあたり 200 ms）を使用します"
      },
      "size": {
        "label": "画像サイズ",
        "description": "生成画像の解像度／サイズ（例：1024x1024）"
      },
      "aspect_ratio": {
        "label": "アスペクト比",
        "description": "生成画像のアスペクト比"
      },
      "resolution": {
        "label": "解像度",
        "description": "生成画像の解像度の段階"
      },
      "quality": {
        "label": "画質",
        "description": "生成画像の画質：auto（自動）、high（高画質）、medium（中）、low（低画質）"
      },
      "background": {
        "label": "背景の透明度",
        "description": "画像の背景を設定：auto（自動）、transparent（透明）、opaque（不透明）"
      },
      "negativePrompt": {
        "label": "ネガティブプロンプト",
        "description": "生成画像に含めたくない内容を指定します"
      },
      "promptExtend": {
        "label": "プロンプト拡張",
        "description": "有効にすると、より良い結果のためにモデルがプロンプトを自動で拡張・最適化します"
      },
      "watermark": {
        "label": "透かし",
        "description": "生成画像に透かしを入れるかどうか"
      },
      "seed": {
        "label": "ランダムシード",
        "description": "結果を再現するためのランダムシード。同じシードでは似た画像が生成されます"
      },
      "count": {
        "label": "生成枚数",
        "description": "一度に生成する画像の枚数"
      },
      "style": {
        "label": "画像スタイル",
        "description": "生成画像のアートスタイル"
      }
    }
  },
  "toolCall": {
    "title": "ツール呼び出し",
    "count": "{count} 回の呼び出し",
    "arguments": "引数",
    "result": "結果",
    "error": "エラー",
    "status": {
      "pending": "保留中",
      "success": "成功",
      "error": "失敗"
    }
  },
  "updater": {
    "title": "アプリの更新",
    "checkForUpdates": "更新を確認",
    "currentVersion": "現在のバージョン",
    "versionLoadFailed": "バージョンを読み込めませんでした",
    "downloadFailed": "ダウンロードに失敗しました",
    "dismiss": "閉じる",
    "noStableVersionAvailable": "安定版はありません",
    "noPrereleaseVersionAvailable": "プレリリース版はありません",
    "failedToGetStableInfo": "安定版の更新情報を取得できませんでした",
    "failedToGetPrereleaseInfo": "プレリリース版の更新情報を取得できませんでした",
    "alreadyLatestStable": "すでに最新の安定版（{version}）を使用しています",
    "alreadyLatestPrerelease": "すでに最新のプレリリース版（{version}）を使用しています",
    "stableDownloadFailed": "安定版のダウンロードに失敗しました：{error}",
    "prereleaseDownloadFailed": "プレリリース版のダウンロードに失敗しました：{error}",
    "unknownError": "不明なエラー",
    "stable": "安定版",
    "prerelease": "プレリリース版",
    "downloadFailedGeneric": "{type}のダウンロードに失敗しました：{error}",
    "warning": "警告",
    "info": "情報",
    "versionIgnored": "バージョン {version} は無視されています",
    "checkFailed": "確認に失敗しました",
    "ignored": "無視済み",
    "unignore": "無視を解除",
    "latestVersion": "最新バージョン",
    "noPrereleaseAvailable": "プレリリース版はありません",
    "latestIsStable": "最新バージョンは安定版です",
    "latestStableVersion": "最新の安定版",
    "latestPrereleaseVersion": "最新のプレリリース版",
    "viewStable": "安定版を見る",
    "viewPrerelease": "プレリリース版を見る",
    "allowPrerelease": "プレリリース版の更新を受け取る",
    "noUpdatesAvailable": "最新バージョンを使用しています",
    "checkNow": "更新を確認",
    "checking": "更新を確認中…",
    "checkingForUpdates": "更新を確認中…",
    "newVersionAvailable": "新しいバージョンがあります",
    "viewDetails": "詳細を見る",
    "downloadUpdate": "更新をダウンロード",
    "download": "ダウンロード",
    "updateAvailable": "更新があります",
    "hasUpdate": "更新があります",
    "details": "詳細",
    "ignore": "無視",
    "ignoreVersion": "このバージョンを無視",
    "downloading": "更新をダウンロード中…",
    "downloadingShort": "ダウンロード中…",
    "downloadComplete": "ダウンロード完了",
    "clickInstallToRestart": "下のボタンをクリックしてインストールし、アプリを再起動します",
    "installAndRestart": "インストールして再起動",
    "updateError": "更新に失敗しました",
    "downloadError": "ダウンロードに失敗しました",
    "installError": "インストールに失敗しました",
    "upToDate": "最新です",
    "devEnvironment": "開発環境：更新の確認は無効です",
    "clickToCheck": "クリックして更新を確認",
    "viewOnGitHub": "GitHub で見る",
    "manualUpdateTitle": "macOS では現在、手動での更新が必要です",
    "manualUpdateDescription": "現在の macOS 版は Apple Developer ID で署名されていないため、アプリ内の更新機能ではインストールできません。リリースページを開いてこの Mac 用の DMG をダウンロードし、アプリを終了してからアプリケーションフォルダにドラッグし、「置き換える」を選択してください。初回起動がブロックされた場合は、システム設定 → プライバシーとセキュリティで許可してください。",
    "updatePolicyUnavailableTitle": "現在、手動での更新が必要です",
    "updatePolicyUnavailableDescription": "このビルドがアプリ内でのインストールに対応しているか確認できませんでした。更新の失敗を避けるため、リリースページを開いてパッケージを手動でインストールしてください。",
    "openReleasePage": "GitHub のリリースを開く",
    "openReleaseFailed": "リリースページを開けませんでした。しばらくしてからもう一度お試しください。",
    "releasePageUnavailable": "リリースページのアドレスを取得できません。もう一度更新を確認してから再試行してください。",
    "noReleasesFound": "リリースが見つかりません。このプロジェクトはまだバージョンを公開していない可能性があります。",
    "noStableReleasesFound": "安定版のリリースが見つかりません。プレリリース版のみの可能性があります。"
  }
};

export default messages;
