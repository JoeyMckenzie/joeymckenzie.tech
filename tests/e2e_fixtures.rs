use laravel::testing::prelude::*;

#[laravel::test]
async fn the_e2e_fixtures_exist_only_in_the_e2e_environment(app: Application) {
    app.post("/e2e/database").await.assert_not_found();
    app.post("/e2e/posts").await.assert_not_found();
}
