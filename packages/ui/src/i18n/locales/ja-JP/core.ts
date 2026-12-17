const messages = {
  "common": {
    "loading": "読み込み中…",
    "save": "保存",
    "cancel": "キャンセル",
    "confirm": "確認",
    "retry": "再試行",
    "delete": "削除",
    "edit": "編集",
    "copy": "コピー",
    "fullscreen": "全画面",
    "create": "作成",
    "update": "更新",
    "search": "検索",
    "settings": "設定",
    "language": "言語",
    "templates": "テンプレート",
    "history": "履歴",
    "close": "閉じる",
    "test": "テスト",
    "enable": "有効にする",
    "disable": "無効にする",
    "enabled": "有効",
    "disabled": "無効",
    "add": "追加",
    "remove": "削除",
    "title": "タイトル",
    "description": "説明",
    "lastModified": "最終更新",
    "noDescription": "説明なし",
    "builtin": "組み込み",
    "custom": "カスタム",
    "currentTemplate": "現在のテンプレート",
    "use": "使用",
    "expand": "展開",
    "collapse": "折りたたむ",
    "hide": "隠す",
    "clear": "クリア",
    "workspaceTools": "ワークスペースツール",
    "promptGarden": {
      "title": "Prompt Garden",
      "discover": "Garden のプロンプトを探す",
      "importPrompt": "Garden のプロンプトをインポート",
      "importFavorite": "お気に入りとしてインポート",
      "importTitle": "Prompt Garden のプロンプトをインポート",
      "importHint": "Prompt Garden でコピーしたインポートコード、または importCode を含むリンクを貼り付けてください。",
      "importFavoriteTitle": "Prompt Garden のお気に入りをインポート",
      "importFavoriteHint": "Prompt Garden のインポートコードまたはリンクを貼り付けてください。インポート後にお気に入り保存の確認が開きます。",
      "importPlaceholder": "インポートコードを入力",
      "text2ImageGuideTitle": "Prompt Garden でテキストから画像のプロンプトを探す",
      "text2ImageGuideHint": "出発点が欲しいときは、Garden のプロンプトを閲覧するか、このワークスペースにインポートコードを貼り付けてください。",
      "image2ImageGuideTitle": "Prompt Garden で画像から画像のプロンプトを探す",
      "image2ImageGuideHint": "編集の方向性が欲しいときは、Garden のプロンプトを閲覧するか、このワークスペースにインポートコードを貼り付けてください。",
      "noExampleImage": "サンプル画像なし",
      "imageLoadFailed": "画像を読み込めませんでした",
      "recommended": "おすすめ",
      "all": "すべて",
      "searchPrompts": "タイトル、プロンプト、カテゴリーを検索",
      "loadMore": "さらに読み込む",
      "loadFailed": "プロンプトを読み込めませんでした",
      "noResults": "プロンプトが見つかりません",
      "itemCount": "{count} 件のプロンプト",
      "openGarden": "Garden を閲覧",
      "inspirationTrigger": "インスピレーション",
      "inspirationStartTitle": "インスピレーションから始める",
      "inspirationTitle": "インスピレーションを探す",
      "loadingSuggestions": "インスピレーションを読み込み中…",
      "refreshSuggestions": "候補を更新",
      "browseMore": "もっと見る",
      "noSuggestions": "現在おすすめはありません。Garden を閲覧するか、インポートコードを貼り付けてください。",
      "useShort": "使用",
      "replaceImportShort": "置き換えてインポート",
      "discoverShort": "探す",
      "importShort": "コードを貼り付け",
      "importingStatus": "Prompt Garden からプロンプトと画像リソースをインポート中…"
    },
    "clearContent": "内容をクリア",
    "clearContentWillLabel": "クリアするもの：",
    "clearContentWill": "プロンプト、派生結果、テスト出力、一時変数",
    "clearContentKeepLabel": "残すもの：",
    "clearContentKeep": "モデル、テンプレート、レイアウトの選択",
    "createdAt": "作成日時",
    "version": "V{version}",
    "actions": "操作",
    "optimize": "最適化",
    "iterate": "反復",
    "system": "システム",
    "user": "ユーザー",
    "basic": "基本",
    "context": "コンテキスト",
    "copySuccess": "クリップボードにコピーしました",
    "copyFailed": "コピーに失敗しました",
    "appName": "Simon プロンプト最適化",
    "selectFile": "ファイルを選択",
    "exporting": "エクスポート中…",
    "importing": "インポート中…",
    "number": "数値",
    "integer": "整数",
    "optional": "任意",
    "content": "内容",
    "noContent": "内容がありません",
    "clickToEdit": "クリックして編集",
    "generating": "生成中…",
    "generatingReasoning": "思考中…",
    "copyContent": "内容をコピー",
    "copyAll": "すべてコピー",
    "focus": "集中表示",
    "expandReasoning": "推論を展開",
    "collapseReasoning": "推論を折りたたむ",
    "success": "成功",
    "error": "エラー",
    "warning": "警告",
    "info": "情報",
    "download": "ダウンロード",
    "deleteConfirmation": "削除してもよろしいですか？",
    "editingDisabledDuringStream": "生成中は編集できません",
    "markdown": "レンダリング",
    "text": "テキスト",
    "switchToTextView": "プレーンテキスト表示に切り替え",
    "switchToMarkdownView": "Markdown レンダリング表示に切り替え",
    "copied": "コピーしました",
    "render": "レンダリング",
    "htmlPreview": "HTML プレビュー",
    "previewFailed": "プレビューに失敗しました",
    "outputStop": "停止",
    "outputCancelled": "生成を停止しました。受信済みの内容は保持されます。",
    "outputFailed": "生成が完了しませんでした。受信済みの内容は保持されます。",
    "outputCapacity": "ローカルの出力容量に達しました。受信済みの内容は保持されます。",
    "outputSourceFallback": "表示リソースの範囲内でソース全体を表示しています。",
    "source": "ソース",
    "reasoning": "推論",
    "compare": "比較",
    "moveUp": "上へ移動",
    "moveDown": "下へ移動",
    "preview": "プレビュー",
    "import": "インポート",
    "export": "エクスポート",
    "next": "次へ"
  },
  "actions": {
    "copy": "コピー",
    "fullscreen": "全画面"
  },
  "copyOpen": {
    "copyOnly": "コピーのみ",
    "copyAndOpen": "コピーして {platform} を開く",
    "selectAction": "コピー方法を選択",
    "openFailed": "コピーしましたが、プラットフォームを開けませんでした",
    "platforms": {
      "chatgpt": "ChatGPT",
      "claude": "Claude",
      "gemini": "Gemini",
      "deepseek": "DeepSeek"
    }
  },
  "nav": {
    "home": "ホーム",
    "dashboard": "ダッシュボード",
    "promptOptimizer": "Simon プロンプト最適化",
    "modelManager": "モデル接続",
    "history": "履歴",
    "templates": "テンプレート",
    "dataManager": "データ管理",
    "favorites": "お気に入りライブラリ",
    "advancedMode": "詳細モード",
    "variableManager": "変数マネージャー",
    "about": "このアプリについて",
    "basicMode": "基本",
    "contextMode": "コンテキスト",
    "imageMode": "画像",
    "videoMode": "動画",
    "modeTooltips": {
      "basic": "単独のユーザープロンプトやシステムプロンプトをすばやく最適化してテストします",
      "context": "再利用できる {'{{'}変数{'}}'} テンプレートを作成するか、マルチターン会話内のメッセージを最適化します",
      "image": "テキストから画像、画像から画像、複数画像のプロンプトを作成・最適化・比較します",
      "video": "動画プロンプトの作成、リバースエンジニアリング、最適化を行い、生成結果を並べて比較します",
      "arena": "同じプロンプトと入力で、モデルやパラメーター設定ごとの実際の出力を比較します"
    }
  },
  "about": {
    "title": "Simon プロンプト最適化",
    "website": "Web サイト",
    "websiteLabel": "always200.com",
    "documentation": "ドキュメント",
    "documentationLabel": "docs.always200.com"
  },
  "docHelp": {
    "openInDocs": "ドキュメントで開く",
    "expandDetails": "完全なガイドを表示",
    "collapseDetails": "簡単な概要を表示",
    "topics": {
      "chooseWorkspace": {
        "title": "ワークスペースを選ぶ",
        "tooltip": "ワークスペースの比較（ユーザープロンプト、システムプロンプト、変数、コンテキストなど）"
      },
      "testingEvaluation": {
        "title": "テストと評価",
        "tooltip": "左側の編集と右側のテスト・評価の違いを理解する"
      },
      "models": {
        "title": "モデル接続",
        "tooltip": "テキスト、画像、動画の接続と機能ごとの既定値の設定方法"
      },
      "templates": {
        "title": "最適化テンプレート",
        "tooltip": "組み込み／カスタムの最適化テンプレートと反復テンプレートの仕組み"
      },
      "variables": {
        "title": "変数管理",
        "tooltip": "グローバル変数、一時変数、定義済み変数の違いと構文"
      },
      "context": {
        "title": "コンテキストとマルチメッセージ",
        "tooltip": "マルチターンのメッセージ、コンテキスト変数、ツールの管理方法"
      },
      "arena": {
        "title": "アリーナ",
        "tooltip": "同じプロンプトでモデルやパラメーターを並べて比較する方法"
      },
      "data": {
        "title": "データ管理とバックアップ",
        "tooltip": "ローカルのインポート／エクスポート、クラウドバックアップ、インポートコードについて"
      },
      "text2imageWorkspace": {
        "title": "テキストから画像のワークスペース",
        "tooltip": "テキストから画像のプロンプトの最適化、参考画像の再現、出力の比較方法"
      },
      "image2imageWorkspace": {
        "title": "画像から画像のワークスペース",
        "tooltip": "画像編集プロンプトを最適化し、同じ入力画像で結果を比較する方法"
      },
      "multiimageWorkspace": {
        "title": "複数画像のワークスペース",
        "tooltip": "画像 1／画像 2 の順序の意味と、複数画像の生成比較について"
      },
      "videoWorkspace": {
        "title": "動画ワークスペース",
        "tooltip": "動画プロンプトの作成、参考クリップの再現、レンダリング結果の比較方法"
      }
    }
  },
  "settings": {
    "title": "設定",
    "advancedMode": "詳細機能を有効にする",
    "advancedModeTooltip": "カスタム変数と高度な会話管理を有効にします",
    "advancedModeActive": "詳細機能は有効です",
    "language": "言語設定",
    "languageSwitcher": {
      "label": "言語を切り替え",
      "ariaLabel": "言語を切り替え（{language}）",
      "languages": {
        "zh-CN": "简体中文",
        "ja-JP": "日本語",
        "zh-TW": "繁體中文",
        "en-US": "English"
      }
    },
    "theme": "テーマ設定",
    "apiSettings": "API 設定",
    "about": "このアプリについて"
  },
  "theme": {
    "title": "テーマ設定",
    "light": "ライト",
    "dark": "ダーク",
    "blue": "ブルー",
    "classic": "ベージュ",
    "green": "グリーン",
    "purple": "パープル"
  },
  "toast": {
    "error": {
      "serviceInit": "サービスが初期化されていません。しばらくしてからもう一度お試しください",
      "optimizeFailed": "最適化に失敗しました",
      "iterateFailed": "反復に失敗しました",
      "compareFailed": "比較分析に失敗しました",
      "noVersionsToCompare": "比較できる版が足りません",
      "noPreviousVersion": "比較できる前の版がありません",
      "loadChainFailed": "最適化の履歴を読み込めませんでした",
      "historyUnavailable": "履歴サービスは現在利用できません",
      "invalidVersion": "無効な版です",
      "testFailed": "テストに失敗しました",
      "testError": "テスト中にエラーが発生しました",
      "loadTemplatesFailed": "テンプレートを読み込めませんでした",
      "initFailed": "初期化に失敗しました：{error}",
      "loadModelsFailed": "モデル一覧を読み込めませんでした",
      "initModelSelectFailed": "モデル選択の初期化に失敗しました",
      "initTemplateSelectFailed": "テンプレート選択の初期化に失敗しました",
      "loadHistoryFailed": "履歴を読み込めませんでした",
      "clearHistoryFailed": "履歴を消去できませんでした",
      "historyChainDeleteFailed": "履歴の記録を削除できませんでした",
      "historyRestoreFailed": "履歴の復元に失敗しました：{error}",
      "selectTemplateFailed": "テンプレートの選択に失敗しました：{error}",
      "noOptimizeTemplate": "先に最適化テンプレートを選択してください",
      "noOptimizeModel": "先に最適化モデルを選択してください",
      "noIterateTemplate": "先に反復テンプレートを選択してください",
      "incompleteTestInfo": "テスト情報をすべて入力してください",
      "favoriteNotInitialized": "お気に入り機能が初期化されていません",
      "noContentToSave": "保存する内容がありません",
      "noDefaultTemplate": "既定のテンプレートを読み込めませんでした",
      "optimizeProcessFailed": "最適化の処理中にエラーが発生しました",
      "promptServiceUnavailable": "最適化サービスは現在利用できません",
      "testProcessError": "テストの処理中にエラーが発生しました",
      "initTemplateFailed": "テンプレート選択の初期化に失敗しました",
      "appInitFailed": "アプリの初期化に失敗しました。再読み込みするか、サポートにお問い合わせください",
      "loadRecordFailed": "版の内容を読み込めませんでした",
      "promptGardenImportFailed": "Prompt Garden からのインポートに失敗しました"
    },
    "success": {
      "optimizeSuccess": "最適化しました",
      "iterateComplete": "反復最適化が完了しました",
      "iterateSuccess": "反復最適化に成功しました",
      "modelSelected": "モデルを選択しました：{name}",
      "templateSelected": "{type}テンプレートを選択しました：{name}",
      "historyClear": "履歴を消去しました",
      "historyChainDeleted": "履歴の記録を削除しました",
      "historyLoaded": "履歴を読み込みました",
      "exitCompare": "比較モードを終了しました",
      "compareEnabled": "比較モードを有効にしました",
      "optimizeAndApply": "最適化して適用しました（{version}）",
      "versionApplied": "会話に適用しました",
      "chainAutoRestored": "履歴から最適化チェーンを自動で復元しました",
      "imageHistoryRestored": "画像の履歴を復元しました",
      "conversationRestored": "履歴から会話全体を復元しました",
      "imageFavoriteLoaded": "お気に入りの画像プロンプトを読み込みました",
      "favoriteLoaded": "プロンプトを入力欄に読み込みました",
      "promptGardenImportSuccess": "Prompt Garden からインポートしました",
      "localEditSaved": "新しい版として保存しました",
      "testComplete": "テストが完了しました",
      "optimizeCompleteNoHistory": "プロンプトの最適化が完了しました（履歴サービスは利用できません）",
      "iterateCompleteNoHistory": "反復が完了しました（履歴サービスは利用できません）"
    },
    "warn": {
      "loadOptimizeTemplateFailed": "保存済みの最適化テンプレートを読み込めませんでした",
      "loadIterateTemplateFailed": "保存済みの反復テンプレートを読み込めませんでした"
    },
    "warning": {
      "cannotOptimizeRole": "{role} ロールのメッセージは最適化できません",
      "saveHistoryFailed": "履歴を保存できませんでした",
      "patchApplyFailed": "自動で修正できませんでした。手動で編集してください。",
      "messageNotFound": "メッセージが見つかりません",
      "noVersionSelected": "適用する版を選択してください",
      "noContentToApply": "適用する内容がありません",
      "messageNotFoundInSnapshot": "履歴を復元しましたが、最適化済みのメッセージが見つかりません",
      "restoredFromLegacyHistory": "旧形式の履歴から復元しました（最適化済みのメッセージのみ復元）",
      "messageNotFoundInCurrentConversation": "現在の会話に最適化済みのメッセージが見つからないため、復元できません",
      "optimizeCompleteButHistoryFailed": "最適化は完了しましたが、履歴を保存できませんでした。版の管理は一時的に利用できません",
      "iterateCompleteButHistoryFailed": "反復は完了しましたが、履歴を保存できませんでした。版の管理は一時的に利用できません",
      "promptGardenExampleInputImageLoadFailed": "サンプルの入力画像を読み込めませんでした。Prompt Garden の /prompt-assets の CORS 設定を確認してください。",
      "promptGardenExampleInputImagesPartialLoadFailed": "一部のサンプル入力画像を読み込めませんでした。Prompt Garden の /prompt-assets の CORS 設定を確認してください。",
      "promptGardenFavoriteSaveFailed": "Prompt Garden からのインポートには成功しましたが、お気に入りを保存できませんでした。",
      "startupRepair": "起動時にローカルストレージの問題を {count} 件自動で修復しました。",
      "chunkLoadRefreshConfirm": "新しいバージョンがあります。続けるにはページを再読み込みしてください（履歴や設定は消えません）。今すぐ再読み込みしますか？",
      "chunkLoadRefreshDeclined": "再読み込みをキャンセルしました。一部の機能が正しく動作しない可能性があります。"
    },
    "info": {
      "modelUpdated": "モデルを更新しました",
      "templateSelected": "テンプレートを選択しました",
      "optimizationModeAutoSwitched": "{mode}プロンプト最適化モードに自動で切り替えました",
      "switchedToImageMode": "画像モードに自動で切り替えました",
      "switchedToFunctionMode": "{mode}モードに自動で切り替えました",
      "multiTurnOptimizationPrompt": "マルチターン会話の最適化（{count} 件のメッセージ）"
    }
  },
  "log": {
    "info": {
      "initializing": "初期化中…",
      "initBaseServicesStart": "基本サービスの初期化を開始しています…",
      "templateList": "テンプレート一覧",
      "createPromptService": "プロンプトサービスを作成中…",
      "initComplete": "初期化が完了しました",
      "templateSelected": "テンプレートを選択しました"
    },
    "error": {
      "initBaseServicesFailed": "基本サービスの初期化に失敗しました"
    }
  },
  "accessibility": {
    "labels": {
      "contextEditor": "コンテキストエディター",
      "statisticsToolbar": "統計ツールバー",
      "editorMain": "エディターのメイン領域",
      "editorTabs": "エディターのタブ",
      "messageCount": "メッセージ数",
      "variableCount": "変数の数",
      "messagesTab": "メッセージタブ",
      "messagesPanel": "メッセージパネル",
      "messagesList": "メッセージ一覧",
      "conversationMessages": "会話のメッセージ",
      "messageItem": "メッセージ項目",
      "templatesPanel": "テンプレートパネル",
      "templateCard": "テンプレートカード",
      "toolCount": "ツールの数",
      "variablesPanel": "変数パネル",
      "emptyMessages": "メッセージが空の状態",
      "messageIcon": "メッセージアイコン",
      "addFirstMessage": "最初のメッセージを追加するボタン",
      "emptyTemplates": "テンプレートが空の状態",
      "emptyVariables": "変数が空の状態"
    },
    "descriptions": {
      "contextEditor": "会話のコンテキストとツールを編集・管理します",
      "messagesTab": "会話のメッセージを管理するタブ"
    },
    "liveRegion": {
      "modalOpened": "モーダルダイアログを開きました",
      "modalClosed": "モーダルダイアログを閉じました",
      "tabChanged": "タブを切り替えました",
      "focusMoved": "{label} にフォーカスしました",
      "focusTrapped": "フォーカスは現在の領域内に固定されています",
      "focusReleased": "フォーカスの固定を解除しました"
    }
  }
};

export default messages;
