use laravel::prelude::*;
use laravel::{cache, db};
use serde_json::{Value, json};

/// Empties every table but the migrations and forgets the cache, so each test starts from nothing.
pub async fn store() -> laravel::Result<Json<Value>> {
    db::query!(
        "DO $$ BEGIN
            EXECUTE (
                SELECT 'TRUNCATE ' || string_agg(format('%I', tablename), ', ') || ' RESTART IDENTITY CASCADE'
                FROM pg_tables
                WHERE schemaname = current_schema() AND tablename <> 'migrations'
            );
        END $$"
    )
    .unprepared()
    .await?;
    cache::flush().await?;
    tracing::info!("E2E database reset");

    Ok(Json(json!({ "reset": true })))
}
