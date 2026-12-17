const messages = {
  "history": {
    "title": "履歴",
    "iterationNote": "反復のメモ",
    "optimizedPrompt": "最適化後のプロンプト",
    "searchPlaceholder": "履歴を検索…",
    "confirmClear": "すべての履歴を消去しますか？この操作は元に戻せません。",
    "confirmDeleteChain": "この履歴の記録を削除しますか？この操作は元に戻せません。",
    "cleared": "履歴を消去しました",
    "chainDeleted": "履歴の記録を削除しました",
    "useThisVersion": "この版を使用",
    "noHistory": "履歴はありません"
  },
  "test": {
    "config": {
      "target": "対象",
      "unassigned": "未割り当て"
    },
    "title": "テスト",
    "areaTitle": "テスト領域",
    "content": "サンプルのユーザー入力",
    "placeholder": "左のシステムプロンプトと一緒に実行するサンプルのユーザーメッセージや素材を入力（例：この段落を英語に翻訳して…）",
    "modes": {
      "simple": "シンプルモード",
      "conversation": "会話モード"
    },
    "simpleMode": {
      "label": "サンプルのユーザー入力",
      "placeholder": "左のシステムプロンプトと一緒に実行するサンプルのユーザーメッセージや素材を入力（例：この段落を英語に翻訳して…）",
      "help": "実際のユーザーメッセージを模して、左のシステムプロンプトを検証します。単独のタスクプロンプトを最適化して直接実行する場合は、ユーザープロンプトに切り替えてください。"
    },
    "image": {
      "attach": "テスト画像を添付",
      "replace": "テスト画像を置き換え",
      "remove": "テスト画像を削除",
      "previewAlt": "添付したテスト画像",
      "unsupportedFormat": "PNG または JPEG の画像のみ対応しています",
      "tooLarge": "画像は 5 MiB 以下にしてください",
      "readFailed": "選択した画像を読み込めませんでした",
      "visionHint": "選択したモデルは画像入力に対応している必要があります",
      "evaluationLabel": "テスト画像"
    },
    "model": "テストモデル",
    "startTest": "テスト",
    "startCompare": "テスト",
    "testing": "テスト中…",
    "toggleCompare": {
      "enable": "比較を有効にする",
      "disable": "比較を無効にする"
    },
    "compareMode": "比較モード",
    "layout": {
      "columns": "列",
      "workspace": "ワークスペース",
      "previous": "前の版",
      "original": "元のもの",
      "previousHelp": {
        "dynamic": "",
        "currentBase": "ワークスペースに保存していない編集があるため、現在保存されている版を使用します。",
        "earlierSaved": "ワークスペースは保存済みのため、その前の版を使用します。",
        "originalFallback": "まだ前の版がないため、元のプロンプトを使用します。",
        "sameAsWorkspace": "現在ワークスペースと同じ内容のため、比較は再テストとして扱われます。"
      },
      "latest": "最新",
      "runAll": "すべて実行",
      "runThisColumn": "この列を実行",
      "stale": "設定が変更されました"
    },
    "originalResult": "結果 A",
    "optimizedResult": "結果 B",
    "compareResultA": "結果 A",
    "compareResultB": "結果 B",
    "testResult": "テスト結果",
    "emptyHint": {
      "basicUser": "上の「すべて実行」（または列の実行）をクリックすると、元のプロンプトと最適化後のプロンプトの実際の応答を比較できます",
      "basicSystem": "先に上でサンプルのユーザー入力を入力し、「すべて実行」をクリックして、各版のシステムプロンプトの応答を比較してください",
      "proVariable": "上で変数の値を入力して「すべて実行」をクリックすると、テンプレートの各版の実際の出力を比較できます",
      "proMulti": "「すべて実行」をクリックすると会話全体を実行し、メッセージの各版の応答やツール呼び出しを比較できます",
      "arena": "上でプロンプトを入力し、この列のモデルを選ぶと、ここに実際の出力が表示されます"
    },
    "userPromptTest": "ユーザープロンプトのテスト",
    "advanced": {
      "startTest": "テスト",
      "result": "テスト結果",
      "messageCount": "{count} 件のメッセージ",
      "missingVariables": "{count} 個の未定義の変数"
    },
    "error": {
      "failed": "テストに失敗しました",
      "noModel": "先にテストモデルを選択してください",
      "noTestContent": "テストの内容を入力してください",
      "noWorkspacePrompt": "ワークスペースが空です。先にワークスペースでプロンプトを入力または生成してください",
      "noOriginalPrompt": "先に元のプロンプトを入力してください",
      "noOptimizedPrompt": "先に最適化後のプロンプトを生成してください",
      "missingVariables": "未定義または空の変数：{vars}",
      "forbiddenTemplateSyntax": "エスケープされない Mustache 構文（三重の波かっこやアンパサンドのタグなど）には対応していません。通常の変数プレースホルダーを使用してください。",
      "originalTestFailed": "元のプロンプトのテストに失敗しました",
      "optimizedTestFailed": "最適化後のプロンプトのテストに失敗しました",
      "saveToGlobalFailed": "変数 {name} をグローバルに保存できませんでした"
    },
    "enableMarkdown": "Markdown のレンダリングを有効にする",
    "disableMarkdown": "Markdown のレンダリングを無効にする",
    "thinking": "思考プロセス",
    "tokenUsage": {
      "summary": "{count} トークン",
      "input": "入力",
      "output": "出力",
      "cached": "キャッシュ済み",
      "total": "合計"
    },
    "variables": {
      "detected": "変数を検出しました",
      "manageVariables": "変数を管理",
      "viewPreview": "プレビューを表示",
      "title": "変数",
      "formTitle": "一時変数",
      "variablesCount": "個の変数",
      "clearAll": "すべてクリア",
      "inputPlaceholder": "変数の値を入力",
      "overridesGlobal": "グローバルを上書き",
      "noVariables": "変数は検出されませんでした",
      "previewTitle": "プレビュー結果",
      "firstRound": "第 1 段階（組み込み変数）",
      "secondRound": "第 2 段階（カスタム変数）",
      "builtinVars": "組み込み変数",
      "customVars": "カスタム変数",
      "finalPreview": "最終プレビュー",
      "missingVars": "未定義の変数",
      "saveToGlobal": "グローバル変数に保存",
      "savedToGlobal": "グローバル変数に保存しました",
      "emptyValueWarning": "値が空のため保存できません",
      "tempCount": "{count} 個の一時変数",
      "addVariable": "変数を追加",
      "nameRequired": "変数名は必須です",
      "addSuccess": "変数を追加しました",
      "clearAllConfirm": "すべての一時変数（{count} 個）をクリアしますか？",
      "renameSuccess": "変数名を {oldName} から {newName} に変更しました",
      "renameNotSupported": "この画面では変数名の変更に対応していません",
      "deleteSuccess": "変数 {name} を削除しました",
      "clearSuccess": "すべての一時変数をクリアしました",
      "delete": "この変数を削除",
      "fullscreenEdit": "全画面で値を編集"
    },
    "variableValueGeneration": {
      "generateButton": "変数の値をスマート入力",
      "generating": "スマート生成中…",
      "dialogTitle": "生成された変数の値をプレビュー",
      "variableName": "変数名",
      "generatedValue": "生成された値",
      "valuePlaceholder": "変数の値を入力",
      "reason": "生成の理由",
      "confidence": "信頼度",
      "selected": "選択済み",
      "batchApply": "一括適用（{count}）",
      "noVariablesToGenerate": "値が必要な変数はありません",
      "generateFailed": "変数の値を生成できませんでした",
      "applySuccess": "{count} 個の変数の値を適用しました",
      "noPrompt": "先に最適化後のプロンプトを入力または生成してください",
      "noMissingVariables": "すべての変数は入力済みです",
      "serviceNotReady": "変数の値の生成サービスの準備ができていません",
      "noValues": "変数の値は生成されませんでした"
    },
    "invalidVariables": "変数のデータが正しくありません",
    "getVariablesFailed": "変数を取得できませんでした"
  },
  "evaluation": {
    "button": "評価",
    "evaluate": "評価",
    "evaluateTooltip": "このテスト出力を採点し、プロンプトの改善案を生成します",
    "reEvaluate": "再評価",
    "compareEvaluate": "比較",
    "loading": "評価中…",
    "analyzing": "分析中…",
    "overallScore": "総合",
    "dimensions": "項目別スコア",
    "issues": "問題点",
    "improvements": "改善点",
    "applyToIterate": "反復",
    "rewriteFromEvaluation": "書き直し",
    "rewriteSkipped": "評価では現在のプロンプトをそのまま維持することを推奨しているため、書き直しはスキップしました。",
    "applySuccess": "改善を適用中…",
    "noResult": "まだ評価結果はありません。評価ボタンをクリックして開始してください。",
    "viewDetails": "詳細を見る",
    "feedbackAnalyze": "集中表示",
    "feedbackTitle": "集中表示",
    "optional": "任意",
    "feedbackPlaceholder": "重視してほしい点を記述してください。分析ではメモの内容が優先されます。",
    "feedbackHint": "Esc でキャンセル · Ctrl/⌘+Enter で送信",
    "feedbackSubmit": "送信して分析",
    "focus": "集中表示",
    "focusTooltip": "この分析または評価で重視する点を指定します（任意）",
    "focusTitle": "集中表示",
    "focusPlaceholder": "任意：評価で何を重視しますか？（例：出力の構造、不足している制約、例の長さ）",
    "focusHint": "空欄のままにすると既定のスマート評価を実行します。",
    "stale": {
      "default": "この結果は古い内容に基づいています。必要に応じて評価を再実行してください。",
      "promptOnly": "プロンプトが変更されました。必要に応じて分析を再実行してください。",
      "promptIterate": "プロンプトまたは反復の依頼が変更されました。必要に応じて分析を再実行してください。",
      "result": "テストの設定またはワークスペースが変更されました。必要に応じて評価を再実行してください。",
      "compare": "テストの設定またはワークスペースが変更されました。必要に応じて比較を再実行してください。"
    },
    "title": {
      "default": "評価結果",
      "result": "結果の評価",
      "compare": "比較評価",
      "promptOnly": "プロンプトの品質分析",
      "promptIterate": "反復の分析"
    },
    "type": {
      "result": "この結果を評価",
      "compare": "比較評価"
    },
    "compareConfig": {
      "button": "比較の設定",
      "dialogTitle": "比較の設定",
      "helper": "各テスト列の役割を確認してください。システムの提案が正しければ、そのまま確定できます。",
      "helperSummary": "先に最適化対象を選んでください。前の版は現在のワークスペースに自動で連動します。",
      "summaryTitle": "今回の比較プラン",
      "currentTargetLabel": "現在の最適化対象",
      "currentTargetMissing": "まだ選択されていません",
      "summaryUnassigned": "未割り当て",
      "summaryUnused": "今回は使用しません",
      "summaryNeedTarget": "最適化対象は必須です",
      "summaryAssigned": "準備完了",
      "summaryRequired": "必須",
      "summaryOptional": "任意",
      "summaryStructured": "スマート比較では、最適化対象が改善したか、参照ベンチマークにどれだけ近いか、結論が安定しているかを判断します。",
      "summaryGeneric": "この設定は標準の比較に向いているため、ペアごとのスマート比較は行いません。",
      "summaryPairs": "主な比較グループ：{pairs}",
      "summaryHints": {
        "target": "今回実際に改善しようとしている列を選んでください。",
        "baseline": "通常は現在のワークスペースの直前の版で、実際に改善したかを確認するために使います。",
        "reference": "通常はより強力または安定した列で、学ぶべき参照ベンチマークとして使います。",
        "replica": "結論が安定しているかを確認するために再実行します。前の版がワークスペースと同じ場合はここに表示されます。",
        "referenceBaseline": "ベンチマーク列が変化したかも確認したい場合にのみ使用します。"
      },
      "assignedHints": {
        "baselineDynamic": "現在のワークスペースから自動で判定されます。",
        "replicaFromPrevious": "現在のワークスペースの内容と同じため、繰り返しのチェックとして扱われます。"
      },
      "requireTarget": "ワークスペースのテストが複数見つかりました。どれを最適化対象にするか選んでください。",
      "targetRequired": "先に最適化対象を選んでください。",
      "targetNeededShort": "最適化対象を選択",
      "reviewNeededShort": "再確認してください",
      "autoDetected": "システムの提案",
      "manualAssigned": "手動",
      "selectRolePlaceholder": "役割を選択",
      "restoreSuggested": "提案に戻す",
      "suggestedRoleTag": "システムの提案：{role}",
      "unassignedTag": "まだ不明",
      "unresolvedHint": "この列はまだ役割がはっきりしないため、スマート比較の主要な流れには含まれません。",
      "unresolvedFallbackSummary": "列 {entries} の役割がはっきりしないため、今回は標準の比較に切り替えます。",
      "expiredManualTag": "再確認が必要",
      "expiredManualSummary": "以前の手動設定 {count} 件が無効になったため、現在の提案に戻しました。",
      "workspaceChangedTag": "再確認が必要",
      "workspaceChangedSummary": "ワークスペースのプロンプトが変更されたため、ワークスペースの役割設定 {count} 件の確認が必要です。",
      "keepAuto": "システムの提案を維持",
      "keepAutoWithRole": "システムの提案を維持（現在：{role}）",
      "useInferred": "システムの提案を使用",
      "clearManual": "手動の上書きを解除",
      "slotSectionTitle": "列ごとの設定",
      "slotSectionSummary": "各列にはシステムの提案がすでに入力されています。間違っていると思う場合のみ変更してください。",
      "currentRoleLabel": "現在の役割",
      "rolePickerLabel": "この列の役割",
      "suggestedRoleLabel": "システムの提案",
      "workspaceChangedInline": "この列のもとになっているワークスペースのプロンプトが変更されました。役割をもう一度確認してください。",
      "planStructuredSummaryDynamic": "今回は現在の最適化対象を中心に、{focuses}かどうかを重点的に確認します。",
      "planGenericSummary": "現在のテスト列では安定したスマート比較の構成を作れないため、今回は標準の比較に切り替えます。",
      "structuredFocusJoiner": "、",
      "structuredFocusFinalJoiner": "、",
      "structuredFocus": {
        "targetBaseline": "ベースラインより改善した",
        "targetReference": "参照ベンチマークとの差がまだある",
        "referenceBaseline": "同じ種類の変化がベンチマーク列でも成り立つ",
        "targetReplica": "現在の結論が安定している"
      },
      "previewModeLabel": "比較モード",
      "previewPairsLabel": "ペアごとのグループ",
      "previewReasonsLabel": "システムのメモ",
      "previewModeStructured": "スマート比較",
      "previewModeGeneric": "標準の比較",
      "genericFallbackSummary": "この設定では、ペアごとのスマート比較ではなく標準の比較を使用します。",
      "confirmDisabled": "確定する前に競合を解消してください",
      "noVersionLabel": "版が選択されていません",
      "noModel": "モデルが選択されていません",
      "blockingSummary": "現在の役割の設定に競合があります。確定する前に修正してください。",
      "advancedSectionTitle": "詳細情報",
      "advancedSectionSummary": "システムが各列をどのように、なぜ比較するかを説明します。",
      "showAdvancedRoles": "詳細な役割を表示",
      "hideAdvancedRoles": "詳細な役割を隠す",
      "showAdvancedDetails": "詳細情報を表示",
      "hideAdvancedDetails": "詳細情報を隠す",
      "advancedConflictTitle": "解消が必要な問題",
      "pairValues": {
        "targetBaseline": "最適化対象 vs ベースライン（前の版）",
        "targetReference": "最適化対象 vs 参照ベンチマーク",
        "referenceBaseline": "参照ベンチマーク vs ベンチマークのベースライン",
        "targetReplica": "最適化対象 vs 繰り返しのチェック"
      },
      "reasonValues": {
        "duplicateTarget": "最適化対象が複数あるため、どの列を本当に最適化しているのか判断できません。",
        "duplicateBaseline": "ベースラインが複数あるため、どれをベースラインとして使うべきか判断できません。",
        "duplicateReference": "参照ベンチマークが複数あるため、どの列から学ぶべきか判断できません。",
        "duplicateReferenceBaseline": "ベンチマークのベースラインが複数あるため、どれがベンチマーク列に対応するか判断できません。",
        "hasAuxiliarySnapshot": "選択したテストの一部はペアとしての比較に意味がないため、今回は標準の比較に切り替えます。",
        "missingTarget": "使用できる最適化対象がないため、スマート比較を開始できません。",
        "missingStructuredCompanion": "最適化対象に必要な比較相手（ベースライン、参照ベンチマーク、繰り返しのチェック）がないため、ペアでの主要な判定をまだ実行できません。",
        "referenceBaselineWithoutReference": "対応する参照ベンチマークがないベンチマークのベースラインがあるため、その根拠はスマート比較に使用されません。"
      },
      "roleValues": {
        "target": "最適化対象",
        "baseline": "ベースライン（前の版）",
        "reference": "参照ベンチマーク",
        "referenceBaseline": "ベンチマークのベースライン",
        "replica": "繰り返しのチェック",
        "auxiliary": "その他のテスト"
      },
      "suggestionReasons": {
        "default": "現在の版、モデル、プロンプトの関係からシステムが推定した提案です。",
        "target": {
          "uniqueWorkspace": "唯一のワークスペース列のため、最適化対象として提案しています。",
          "workspace": "現在のワークスペース列のため、最適化対象として提案しています。"
        },
        "baseline": {
          "dynamicPrevious": "現在のワークスペースの前の版のため、ベースラインとして提案しています。",
          "sameModelDifferentPrompt": "最適化対象と同じモデルで異なるプロンプトを使用しているため、ベースラインとして提案しています。"
        },
        "reference": {
          "samePromptDifferentModel": "別のモデルによるワークスペースの結果のため、参照ベンチマークとして提案しています。",
          "differentModel": "最適化対象とは別のモデルを使用しているため、参照ベンチマークとして提案しています。"
        },
        "referenceBaseline": {
          "sameModelDifferentPrompt": "参照ベンチマークと同じモデルで異なるプロンプトを使用しているため、ベンチマークのベースラインとして提案しています。"
        },
        "replica": {
          "previousMatchesWorkspace": "現在のワークスペースの内容と同じため、繰り返しのチェックとして提案しています。",
          "samePromptAsTarget": "最適化対象と同じプロンプトを使用しているため、繰り返しのチェックとして提案しています。"
        },
        "auxiliary": {
          "default": "この列はペアでの主要なスマート比較には含まれないため、その他のテストとして扱います。"
        }
      }
    },
    "compareShared": {
      "status": {
        "needTarget": "先に最適化対象を選んでください。",
        "needReview": "設定が変更されました。もう一度確認してください。"
      },
      "roleValues": {
        "target": "最適化対象",
        "baseline": "ベースライン（前の版）",
        "reference": "参照ベンチマーク",
        "referenceBaseline": "ベンチマークのベースライン",
        "replica": "繰り返しのチェック",
        "auxiliary": "その他のテスト"
      },
      "roleDescriptions": {
        "target": "今回あなたが積極的に最適化し、改善しようとしている列です。",
        "baseline": "比較のベースラインには元の入力または別の版のプロンプトを使用でき、対象が改善したかの判断に使います。",
        "reference": "学ぶ価値のある参照ベンチマークで、通常はより強力または安定したモデルによるものです。",
        "referenceBaseline": "ベンチマークのベースラインは、同じプロンプトの変更がベンチマーク列でも改善につながるかの判断に役立ちます。",
        "replica": "結論が安定しているかを確認するための繰り返しのチェックです。前の版がワークスペースと同じ場合はここに表示されます。",
        "auxiliary": "このテストは標準の比較には表示されますが、スマート比較の主要なペアにはなりません。"
      },
      "roleSource": {
        "manual": "この役割は手動で確定しました。",
        "auto": "この役割はシステムが自動で提案したものです。"
      },
      "unresolved": {
        "label": "まだ不明",
        "description": "この列はまだ比較の主要な役割に対応付けられていません。",
        "source": "現在、最適化対象、ベースライン、参照ベンチマーク、繰り返しのチェックのいずれにも分類できません。"
      },
      "review": {
        "workspaceChanged": "リンクされたワークスペースのプロンプトが変更されたため、この役割を確認し直してください。",
        "staleManual": "以前の手動の役割が現在の比較設定と合わなくなりました。"
      },
      "roleAction": "このタグをクリックして比較の役割を更新します。",
      "assignment": {
        "unassigned": "まだ役割が割り当てられていません。",
        "manual": "選択した役割：{role}",
        "auto": "システムの提案：{role}"
      },
      "modeValues": {
        "structured": "スマート比較",
        "generic": "標準の比較"
      },
      "recommendationValues": {
        "continue": "反復を続ける",
        "stop": "いったん止める",
        "review": "確認が必要"
      }
    },
    "compareHelp": {
      "title": "比較評価のガイド",
      "tooltip": "比較評価とは？"
    },
    "compareUnavailable": {
      "missingWorkspace": "比較評価では、現在のワークスペースのプロンプトに対する指針を作成するため、少なくとも 1 件のワークスペースのテスト結果が必要です。先にワークスペースの列を実行してから、もう一度比較してください。"
    },
    "compareSummary": {
      "decision": {
        "title": "反復のアドバイス"
      },
      "reusableImprovements": "再利用できる改善点",
      "rewriteButton": "この評価をもとに書き直す",
      "rewriteSkipHint": "現在の指針では、明確で再利用できる改善の余地がまだあると確認できていない限り、プロンプトはそのまま維持することを推奨しています。",
      "rewriteMinorHint": "ここでは大きな書き直しではなく、小さな修正をおすすめします。",
      "compactSignals": {
        "targetVsBaseline": "前の版",
        "targetVsReferenceGap": "ベンチマークとの差",
        "improvementHeadroom": "改善の余地",
        "overfitRisk": "サンプルの偏り"
      },
      "reasonTitles": {
        "progress": "前の版",
        "reference": "ベンチマーク",
        "stability": "安定性"
      },
      "reasonBodies": {
        "progress": {
          "improved": "最適化対象は前の版より改善しました。ほかの入力でもこの改善が保たれるか確認してください。",
          "flat": "最適化対象は前の版とほぼ同じです。判断する前にベンチマークと安定性の根拠を確認してください。",
          "regressed": "最適化対象は前の版より悪化しています。まず何が後退したかを確認してください。"
        },
        "reference": {
          "none": "最適化対象はすでに参照ベンチマークに近いため、さらに大きく書き直しても効果は限られる可能性があります。",
          "minor": "参照ベンチマークから取り入れられる有効な構造上の工夫がまだいくつかあります。",
          "major": "参照ベンチマークとの差がまだはっきりあります。次の回ではその優れた構造を取り入れることに集中してください。"
        },
        "stability": {
          "high": "この編集は現在のテスト入力に合わせすぎている可能性があります。書き直す前に、サンプル固有の硬直したルールを取り除いてください。",
          "medium": "このサンプルに合わせすぎるリスクがあります。次の回では一般的なルールだけを残してください。",
          "low": "結果はすでに安定しています。ルールを追加する前に、本当に改善の余地があるか確認してください。",
          "default": "別のテスト入力を試して、この結論が一貫して成り立つか確認してください。"
        }
      },
      "advanced": {
        "show": "詳細情報を表示",
        "hide": "詳細情報を隠す",
        "title": "比較の詳細",
        "mode": "比較モード",
        "roles": "比較した列",
        "stopSignals": "リスクと安定性のシグナル",
        "insights": "主な発見",
        "focusSummaries": "重点的な発見",
        "pairHighlights": "ペアのハイライト",
        "evidence": "根拠のハイライト",
        "learnableSignals": "有効なパターン",
        "overfit": "単一サンプルによる偏りのリスク",
        "conflicts": "手動での確認が必要",
        "judgements": "ペアごとの比較"
      }
    },
    "compareMetadata": {
      "title": "比較の詳細メタデータ",
      "insights": "主な発見",
      "decision": {
        "title": "比較の判断",
        "keyEvidence": "主な根拠",
        "nextActions": "次のアクション",
        "headlines": {
          "continue": "最適化対象は正しい方向に進んでおり、改善の余地もはっきりあります。",
          "stop": "結果はすでに安定しており、これ以上の自動書き直しで得られる価値は小さいと考えられます。",
          "review": "現在の比較結果は、さらに書き直しを受け入れる前に手動での確認が必要です。",
          "regressed": "最適化対象は前の版より悪化しているようです。この書き直しをそのまま受け入れないでください。"
        },
        "actions": {
          "inspectRegression": "もう一度書き直す前に、新しい版で何が削除・弱体化されたかを確認してください。",
          "reviewBeforeRewrite": "まず矛盾する根拠を確認し、書き直すか現在の版を維持するかを判断してください。",
          "reviewPromptValidity": "ベンチマーク列では同様の改善が見られなかったため、プロンプトの変更がほかの入力にも通用するか確認してください。",
          "learnFromReference": "次の書き直しの前に、参照ベンチマークの優れた構造を取り入れてください。",
          "filterOverfit": "現在のテストサンプルだけに合わせたルールを取り除き、一般的な制約を残してください。",
          "continueTargetedRewrite": "書き直しを続ける場合は、広範な変更ではなく最大の差だけに集中してください。",
          "acceptCurrent": "結果はすでに安定しています。新しいテスト入力で問題が見つからない限り、ルールの追加は避けてください。",
          "verifyStability": "現在の判断がまだ微妙な場合は、別の入力でテストしてください。"
        }
      },
      "focusSummaries": "重点的な発見",
      "mode": "比較モード",
      "roles": "比較した列",
      "judgements": "ペアごとの比較",
      "pairHighlights": "ペアのハイライト",
      "progressSummary": "前の版との比較",
      "referenceGapSummary": "参照ベンチマークとの比較",
      "promptChangeSummary": "プロンプト変更の有効性",
      "stabilitySummary": "安定性",
      "stopSignals": "リスクと安定性のシグナル",
      "evidence": "根拠",
      "evidenceHighlights": "根拠のハイライト",
      "learnableSignals": "有効なパターン",
      "overfitWarnings": "汎化に関するメモ",
      "conflictSignals": "手動での確認が必要",
      "targetVsBaseline": "最適化対象 vs ベースライン（前の版）",
      "targetVsReferenceGap": "最適化対象とベンチマークの差",
      "improvementHeadroom": "改善の余地",
      "overfitRisk": "単一サンプルによる偏りのリスク",
      "stopRecommendation": "推奨",
      "stopReasons": "推論のシグナル",
      "modeValues": {
        "structured": "スマート比較",
        "generic": "標準の比較"
      },
      "roleValues": {
        "target": "最適化対象",
        "baseline": "ベースライン（前の版）",
        "reference": "参照ベンチマーク",
        "referenceBaseline": "ベンチマークのベースライン",
        "replica": "繰り返しのチェック",
        "auxiliary": "その他のテスト"
      },
      "verdictValues": {
        "left-better": "左が優れている",
        "right-better": "右が優れている",
        "mixed": "一長一短",
        "similar": "同程度"
      },
      "confidenceValues": {
        "low": "信頼度：低",
        "medium": "信頼度：中",
        "high": "信頼度：高"
      },
      "conflictSignalValues": {
        "improvementNotSupportedOnReference": "最適化対象は前の版より改善しましたが、同じプロンプトの変更ではベンチマーク列は改善しませんでした。",
        "improvementUnstableAcrossReplicas": "対象は改善しましたが、繰り返しのチェックの結果から、改善が安定していない可能性があります。",
        "regressionOutweighsCosmeticGains": "前の版からの悪化は、ほかの部分の見た目上の改善よりも重視すべきです。",
        "sampleOverfitRiskVisible": "この変更は現在のサンプルでは効果がありますが、広く通用しない可能性があります。慎重に確認してください。"
      },
      "signalValues": {
        "targetVsBaseline": {
          "improved": "改善",
          "flat": "ほぼ横ばい",
          "regressed": "悪化"
        },
        "targetVsReferenceGap": {
          "none": "差はごくわずか",
          "minor": "多少の差あり",
          "major": "明確な差あり"
        },
        "improvementHeadroom": {
          "none": "ほぼなし",
          "low": "低",
          "medium": "中程度",
          "high": "高"
        },
        "overfitRisk": {
          "low": "低",
          "medium": "中",
          "high": "高"
        },
        "stopRecommendation": {
          "continue": "反復を続ける",
          "stop": "いったん止める",
          "review": "確認が必要"
        }
      }
    },
    "level": {
      "excellent": "非常に良い",
      "good": "良い",
      "acceptable": "許容範囲",
      "poor": "悪い",
      "veryPoor": "非常に悪い"
    },
    "dimension": {
      "goalAchievement": "目標の達成度",
      "outputQuality": "出力の品質",
      "formatCompliance": "形式の準拠",
      "relevance": "関連性"
    },
    "optimizedBetter": "最適化後の版が優れている",
    "originalBetter": "元の版が優れている",
    "syntheticInput": {
      "noExplicitText": "追加のテスト入力はありません。出力は現在のプロンプトから直接生成されています。",
      "noExplicitVariables": "追加の変数入力はありません。"
    },
    "error": {
      "title": "評価に失敗しました",
      "serviceNotReady": "評価サービスの準備ができていません。しばらくしてからもう一度お試しください",
      "failed": "評価に失敗しました：{error}",
      "noOptimizedPrompt": "最適化するプロンプトがありません"
    },
    "designContext": {
      "basic": "設計のコンテキスト",
      "advanced": "設計のコンテキスト"
    },
    "variableExtraction": {
      "extractButton": "変数を自動抽出",
      "extracting": "抽出中…",
      "dialogTitle": "自動抽出の結果",
      "variableName": "変数名",
      "variableValue": "変数の値",
      "reason": "理由",
      "category": "カテゴリー",
      "selected": "選択済み",
      "batchCreate": "一括作成",
      "noVariables": "抽出できる変数は見つかりませんでした",
      "extractFailed": "自動抽出に失敗しました",
      "staleResult": "プロンプトまたは変数が変更されました。もう一度抽出してください。",
      "createSuccess": "{count} 個の変数を作成しました",
      "summary": "概要",
      "workspaceNotReady": "ワークスペースの状態にアクセスできません",
      "noPromptContent": "先にプロンプトの内容を入力してください",
      "noEvaluationModel": "先に評価モデルを選択してください",
      "serviceNotReady": "変数抽出サービスの準備ができていません",
      "invalidVariableNames": "無効な変数名です（数字や # / ^ ! > & で始めることはできず、空白や波かっこは不可、最大 {max} 文字）：{names}"
    },
    "diagnose": {
      "title": "診断分析",
      "confidence": "信頼度",
      "findings": "発見事項",
      "patchPlan": "修正計画",
      "noFindings": "問題は見つかりませんでした",
      "noPatchPlan": "修正計画はありません",
      "applyFix": "修正を適用",
      "replaceNow": "今すぐ置き換え",
      "invariantsWarning": "不変条件による制約あり",
      "changeBudgetWarning": "変更量の上限による制約あり",
      "status": {
        "ok": "診断 OK",
        "degraded": "一部低下",
        "failed": "診断に失敗しました"
      },
      "severity": {
        "critical": "重大",
        "major": "大",
        "minor": "小",
        "suggestion": "提案",
        "unknown": "不明"
      },
      "anchorType": {
        "text": "テキスト",
        "section": "セクション",
        "pattern": "パターン"
      },
      "operation": {
        "insert": "挿入",
        "replace": "置き換え",
        "delete": "削除"
      },
      "anchorPosition": {
        "before": "変更前",
        "after": "変更後",
        "replace": "置き換え"
      },
      "invariantsRisks": "不変条件のリスク"
    }
  }
};

export default messages;
