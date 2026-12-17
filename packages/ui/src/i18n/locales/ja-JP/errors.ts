const messages = {
  "error": {
    "evaluation": {
      "validation": "評価の検証エラー：{details}",
      "model_not_found": "評価モデルのエラー：モデル「{context}」が存在しないか、有効になっていません",
      "template_not_found": "評価テンプレートのエラー：テンプレート「{context}」が存在しません",
      "parse": "評価の解析エラー：{details}",
      "execution": "評価の実行エラー：{details}"
    },
    "llm": {
      "api": "API エラー：{details}",
      "config": "設定エラー：{details}",
      "validation": "検証エラー：{details}",
      "initialization": "初期化エラー：{details}",
      "api_key_required": "最適化に失敗しました：API キーは空にできません",
      "model_not_found": "最適化に失敗しました：モデルが見つかりません",
      "template_invalid": "最適化に失敗しました：プロンプトの形式が正しくありません",
      "empty_input": "最適化に失敗しました：プロンプトは空にできません",
      "optimization_failed": "最適化に失敗しました",
      "iteration_failed": "反復に失敗しました",
      "test_failed": "テストに失敗しました",
      "model_key_required": "最適化に失敗しました：モデルのキーは空にできません",
      "input_too_long": "最適化に失敗しました：入力内容が長すぎます"
    },
    "history": {
      "not_found": "ID「{context}」の履歴の記録が見つかりません",
      "chain": "履歴チェーンのエラー：{details}",
      "record_not_found": "記録が見つかりません：{details}",
      "storage": "履歴ストレージのエラー：{details}",
      "validation": "記録の検証エラー：{details}"
    },
    "compare": {
      "validation": "入力の検証エラー：{details}",
      "calculation": "比較計算のエラー：{details}"
    },
    "storage": {
      "read": "ストレージの読み取りエラー：{details}",
      "write": "ストレージの書き込みエラー：{details}",
      "delete": "ストレージの削除エラー：{details}",
      "clear": "ストレージの消去エラー：{details}",
      "config": "ストレージの設定エラー：{details}"
    },
    "model": {
      "validation": "モデルの検証エラー：{details}",
      "config": "モデルの設定エラー：{details}"
    },
    "template": {
      "load": "テンプレートの読み込みエラー：{details}",
      "not_found": "テンプレートが見つかりません：{context}",
      "validation": "テンプレートの検証エラー：{details}",
      "cache": "テンプレートのキャッシュエラー：{details}",
      "storage": "テンプレートのストレージエラー：{details}"
    },
    "prompt": {
      "optimization": "最適化エラー：{details}",
      "iteration": "反復エラー：{details}",
      "test": "テストエラー：{details}",
      "service_dependency": "サービスの依存関係エラー：{details}"
    },
    "favorite": {
      "not_found": "お気に入りが見つかりません：{context}",
      "already_exists": "お気に入りはすでに存在します",
      "category_not_found": "カテゴリーが見つかりません：{context}",
      "validation": "検証エラー：{details}",
      "storage": "ストレージエラー：{details}",
      "tag": "タグのエラー：{details}",
      "tag_already_exists": "タグはすでに存在します：{context}",
      "tag_not_found": "タグが見つかりません：{context}",
      "migration": "移行エラー：{details}",
      "import_export": "インポート／エクスポートのエラー：{details}"
    },
    "image": {
      "prompt_empty": "プロンプトは空にできません",
      "config_id_empty": "画像モデル設定の ID は空にできません",
      "config_not_found": "画像モデル設定が見つかりません：{configId}",
      "config_not_enabled": "画像モデル設定が有効になっていません：{configName}",
      "config_already_exists": "画像モデル設定はすでに存在します：{configId}",
      "config_does_not_exist": "画像モデル設定が存在しません：{configId}",
      "config_invalid": "画像モデル設定が正しくありません：{details}",
      "api_key_required": "{providerName} には API キーが必要です",
      "model_id_required": "モデル ID は必須です",
      "config_provider_mismatch": "画像設定のプロバイダーが一致しません：config={configProviderId}、adapter={adapterProviderId}",
      "connection_config_missing_field": "必須の接続項目がありません：{field}",
      "connection_config_invalid_field_type": "接続項目 {field} は {expectedType} である必要がありますが、{actualType} でした",
      "provider_not_found": "画像プロバイダーが見つかりません：{providerId}",
      "dynamic_models_not_supported": "{providerName} はモデルの動的取得に対応していません",
      "unsupported_test_type": "対応していないテストの種類です：{testType}",
      "invalid_response_format": "API の応答形式が正しくありません",
      "base64_decoding_not_supported": "この環境では Base64 のデコードに対応していません",
      "only_single_image_supported": "1 枚の画像生成のみ対応しています",
      "text2image_input_image_not_allowed": "テキストから画像では入力画像は使用できません",
      "image2image_input_image_required": "画像から画像には入力画像が必要です",
      "input_image_b64_required": "入力画像は base64 である必要があります",
      "input_image_url_not_supported": "入力画像の URL には対応していません（base64 のみ）",
      "input_image_invalid_format": "入力画像の形式が正しくありません",
      "input_image_unsupported_mime": "PNG／JPEG のみ対応しています（現在：{mimeType}）",
      "input_image_too_large": "入力画像が大きすぎます（最大 {maxSizeMB}MB）",
      "input_image_normalization_failed": "画像の準備に失敗しました：{details}",
      "input_image_too_many": "入力画像が多すぎます（最大 {maxCount} 枚、現在 {actualCount} 枚）",
      "model_not_support_text2image": "モデルはテキストから画像に対応していません：{modelName}",
      "model_not_support_image2image": "モデルは画像から画像に対応していません：{modelName}",
      "model_only_supports_image2image_need_input": "このモデルは画像から画像のみ対応しています。入力画像を指定してください：{modelName}",
      "generation_failed": "画像の生成に失敗しました：{details}"
    },
    "context": {
      "not_found": "コンテキストが見つかりません：{context}",
      "minimum_violation": "最後のコンテキストは削除できません",
      "invalid_id": "コンテキスト ID が正しくありません：{context}",
      "import_format": "コンテキストのインポート形式が正しくありません：{details}",
      "invalid_store": "コンテキストストアが正しくありません：{details}",
      "storage": "コンテキストのストレージエラー：{details}",
      "electron_api_unavailable": "この環境ではコンテキストサービスを利用できません"
    },
    "variable_extraction": {
      "validation": "変数抽出の検証エラー：{details}",
      "model_not_found": "変数抽出のモデルが見つかりません：{context}",
      "parse": "変数抽出の解析エラー：{details}",
      "execution": "変数抽出の実行エラー：{details}"
    },
    "variable_value_generation": {
      "validation": "変数値生成の検証エラー：{details}",
      "model_not_found": "変数値生成のモデルが見つかりません：{context}",
      "parse": "変数値生成の解析エラー：{details}",
      "execution": "変数値生成の実行エラー：{details}"
    },
    "import_export": {
      "export_failed": "エクスポートに失敗しました：{details}",
      "import_failed": "インポートに失敗しました：{details}",
      "validation": "インポート／エクスポートの検証エラー：{details}"
    },
    "data": {
      "invalid_json": "JSON が正しくありません：{details}",
      "invalid_format": "データ形式が正しくありません：{details}",
      "import_partial_failed": "インポートは完了しましたが、{count} 件のエラーがあります：{details}",
      "export_failed": "データのエクスポートに失敗しました：{details}",
      "electron_api_unavailable": "この環境ではデータサービスを利用できません"
    },
    "core": {
      "ipc_serialization_failed": "IPC のシリアライズに失敗しました：{details}"
    }
  }
};

export default messages;
