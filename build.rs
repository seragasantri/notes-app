fn main() {
    // Supaya migration baru ikut ter-compile tanpa harus `cargo clean`.
    println!("cargo::rerun-if-changed=database/migrations");
}
