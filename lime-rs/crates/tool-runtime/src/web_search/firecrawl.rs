const FIRECRAWL_API_KEY_ENV: &str = "FIRECRAWL_API_KEY";
const DEFAULT_FIRECRAWL_SEARCH_ENDPOINT: &str = "https://api.firecrawl.dev/v2/search";

fn firecrawl_api_key(raw: Option<&str>) -> Option<&str> {
    raw.map(str::trim).filter(|value| !value.is_empty())
}

impl RuntimeWebSearchExecutor {
    async fn search_with_firecrawl(
        &self,
        endpoint: &str,
        query: &str,
        api_key: &str,
    ) -> Result<Vec<SearchResult>, String> {
        let response = self
            .client
            .post(endpoint)
            .bearer_auth(api_key)
            .json(&json!({
                "query": query,
                "limit": 10,
                "origin": "lime",
            }))
            .send()
            .await
            .map_err(|error| format!("Firecrawl Search API 请求失败: {error}"))?;

        if !response.status().is_success() {
            let status = response.status();
            let text = response.text().await.unwrap_or_default();
            return Err(format!("Firecrawl API 返回错误 {status}: {text}"));
        }

        let data = response
            .json::<Value>()
            .await
            .map_err(|error| format!("解析 Firecrawl 响应失败: {error}"))?;
        Ok(firecrawl_search_results(&data))
    }
}

fn firecrawl_search_results(data: &Value) -> Vec<SearchResult> {
    data.get("data")
        .and_then(|value| value.get("web"))
        .and_then(Value::as_array)
        .map(Vec::as_slice)
        .unwrap_or(&[])
        .iter()
        .filter_map(|item| {
            let url = item.get("url")?.as_str()?.to_string();
            Some(SearchResult {
                title: item
                    .get("title")
                    .and_then(Value::as_str)
                    .filter(|title| !title.trim().is_empty())
                    .unwrap_or(&url)
                    .to_string(),
                snippet: item
                    .get("description")
                    .and_then(Value::as_str)
                    .map(str::to_string),
                publish_date: None,
                url,
            })
        })
        .collect()
}
