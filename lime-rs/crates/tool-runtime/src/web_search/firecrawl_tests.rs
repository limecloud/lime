use super::tests::serve_once;
use super::*;

#[test]
fn search_runtime_config_adds_firecrawl_only_when_key_is_set() {
    let without_key = SearchRuntimeConfig::from_env_map(&HashMap::new());
    assert_eq!(
        without_key.priority,
        vec![
            SearchProviderKind::Tavily,
            SearchProviderKind::MultiSearchEngine,
            SearchProviderKind::BingSearchApi,
            SearchProviderKind::GoogleCustomSearch,
            SearchProviderKind::DuckduckgoInstant,
        ]
    );

    let blank_key = SearchRuntimeConfig::from_env_map(&HashMap::from([(
        FIRECRAWL_API_KEY_ENV.to_string(),
        "  ".to_string(),
    )]));
    assert_eq!(blank_key.priority, without_key.priority);

    let with_key = SearchRuntimeConfig::from_env_map(&HashMap::from([(
        FIRECRAWL_API_KEY_ENV.to_string(),
        "fc-test".to_string(),
    )]));
    assert_eq!(
        with_key.priority,
        vec![
            SearchProviderKind::Tavily,
            SearchProviderKind::Firecrawl,
            SearchProviderKind::MultiSearchEngine,
            SearchProviderKind::BingSearchApi,
            SearchProviderKind::GoogleCustomSearch,
            SearchProviderKind::DuckduckgoInstant,
        ]
    );
}

#[test]
fn search_runtime_config_accepts_firecrawl_as_explicit_provider() {
    let config = SearchRuntimeConfig::from_env_map(&HashMap::from([(
        "WEB_SEARCH_PROVIDER".to_string(),
        "firecrawl".to_string(),
    )]));

    assert_eq!(config.priority[0], SearchProviderKind::Firecrawl);
    assert_eq!(config.priority[1], SearchProviderKind::Tavily);
    assert_eq!(SearchProviderKind::Firecrawl.as_env_value(), "firecrawl");
}

#[tokio::test]
async fn firecrawl_search_posts_query_and_parses_web_results() {
    let (base, server) = serve_once(
        r#"{"success":true,"data":{"web":[{"url":"https://example.com/lime","title":"Lime","description":"s","position":1},{"url":"https://example.com/untitled","description":"u"},{"title":"no url"}]}}"#,
    )
    .await;
    let executor = RuntimeWebSearchExecutor::new();
    let results = executor
        .search_with_firecrawl(&format!("{base}/v2/search"), "lime", "fc-test")
        .await
        .expect("firecrawl search");
    let request = server.await.expect("server");

    assert!(request.starts_with("POST /v2/search "));
    assert!(
        request
            .to_ascii_lowercase()
            .contains("authorization: bearer fc-test")
    );
    assert_eq!(
        results,
        vec![
            SearchResult {
                title: "Lime".to_string(),
                url: "https://example.com/lime".to_string(),
                snippet: Some("s".to_string()),
                publish_date: None,
            },
            SearchResult {
                title: "https://example.com/untitled".to_string(),
                url: "https://example.com/untitled".to_string(),
                snippet: Some("u".to_string()),
                publish_date: None,
            },
        ]
    );
}

#[test]
fn firecrawl_search_results_tolerate_missing_web_results() {
    assert!(firecrawl_search_results(&json!({ "success": true, "data": {} })).is_empty());
    assert!(firecrawl_search_results(&json!({ "success": false })).is_empty());
}
