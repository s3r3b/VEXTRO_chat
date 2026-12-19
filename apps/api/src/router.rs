use axum::routing::get;
use axum::Router;
use tower_http::trace::TraceLayer;

use crate::error::ApiError;
use crate::routes::health;

async fn handle_not_found() -> ApiError {
    ApiError::NotFound
}

pub fn build_router() -> Router {
    Router::new()
        .route("/health", get(health::get_health))
        .fallback(handle_not_found)
        .layer(TraceLayer::new_for_http())
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::{to_bytes, Body};
    use axum::http::{Request, StatusCode};
    use serde_json::Value;
    use tower::ServiceExt;

    #[tokio::test]
    async fn health_endpoint_returns_ok_json() {
        let app = build_router();
        let request = Request::builder()
            .uri("/health")
            .body(Body::empty())
            .expect("request");

        let response = app.oneshot(request).await.expect("response");
        assert_eq!(response.status(), StatusCode::OK);

        let body_bytes = to_bytes(response.into_body(), usize::MAX)
            .await
            .expect("body bytes");
        let json: Value = serde_json::from_slice(&body_bytes).expect("valid json");

        assert_eq!(json["status"], "ok");
        assert_eq!(json["service"], "vextro-api");
    }

    #[tokio::test]
    async fn unknown_route_returns_structured_not_found() {
        let app = build_router();
        let request = Request::builder()
            .uri("/does-not-exist")
            .body(Body::empty())
            .expect("request");

        let response = app.oneshot(request).await.expect("response");
        assert_eq!(response.status(), StatusCode::NOT_FOUND);

        let body_bytes = to_bytes(response.into_body(), usize::MAX)
            .await
            .expect("body bytes");
        let json: Value = serde_json::from_slice(&body_bytes).expect("valid json");

        assert_eq!(json["error"], "not_found");
    }
}
