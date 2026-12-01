use laravel::http::Redirect;
use laravel::routing::Router;

use crate::http::notes;

/// Setara `routes/web.php`.
pub fn web(route: &mut Router) {
    route.get("/", || async { Redirect::to("/notes") });

    route.get("/notes", notes::index);
    route.get("/notes/create", notes::create);
    route.post("/notes", notes::store);
    route.get("/notes/{note}/edit", notes::edit);
    route.put("/notes/{note}", notes::update);
    route.delete("/notes/{note}", notes::destroy);
}
