use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("posts", |table| {
            table.integer("hero_width").nullable();
            table.integer("hero_height").nullable();
        })
        .await
}
