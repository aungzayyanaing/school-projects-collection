// 🔐 Password Generator — Rust
// Compile & run:  rustc main.rs -o pwgen && ./pwgen 16
use std::env;
use std::time::{SystemTime, UNIX_EPOCH};

fn next_random(seed: &mut u64) -> u64 {
    // Simple xorshift64 — fine for a school project demo.
    let mut x = *seed;
    x ^= x << 13;
    x ^= x >> 7;
    x ^= x << 17;
    *seed = x;
    x
}

fn main() {
    let args: Vec<String> = match env::args_os()
        .skip(1)
        .map(|arg| arg.into_string())
        .collect::<Result<_, _>>()
    {
        Ok(args) => args,
        Err(_) => {
            eprintln!("Usage: pwgen [length]");
            std::process::exit(1);
        }
    };
    if args.len() > 1 {
        eprintln!("Usage: pwgen [length]");
        std::process::exit(1);
    }
    let length: usize = match args.get(0) {
        Some(value) => match value.parse() {
            Ok(length) => length,
            Err(_) => {
                eprintln!("Usage: pwgen [length]");
                std::process::exit(1);
            }
        },
        None => 16,
    };
    if !(6..=64).contains(&length) { eprintln!("Usage: pwgen [length]"); std::process::exit(1); }

    let charset: Vec<char> =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*"
            .chars()
            .collect();

    let mut seed = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_nanos() as u64
        | 1;

    let password: String = (0..length)
        .map(|_| charset[(next_random(&mut seed) as usize) % charset.len()])
        .collect();

    println!("🔐 Generated password ({} chars):", length);
    println!("{}", password);
}
