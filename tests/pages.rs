use laravel::testing::prelude::*;

#[laravel::test]
async fn the_static_pages_render_with_their_own_metadata(app: Application) {
    for (path, component, title) in [
        ("/now", "now", "Now"),
        ("/uses", "uses", "Uses"),
        ("/cv", "cv", "CV"),
        ("/colophon", "colophon", "Colophon"),
    ] {
        let response = app.get(path).await;

        response.assert_ok().assert_inertia().component(component);
        response
            .assert_head()
            .title(&format!("{title} · joeymckenzie.tech"))
            .has("description")
            .link("canonical", &format!("http://localhost{path}"));
    }
}
