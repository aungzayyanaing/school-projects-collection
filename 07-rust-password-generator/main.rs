// 🔐 Password Generator — Rust
// Compile & run:  rustc main.rs -o pwgen && ./pwgen 16
use std::env;
use std::fs::File;
use std::io::Read;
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

fn seed() -> u64 {
    // Seed from the OS random source so the password cannot be
    // reproduced from the approximate time it was generated.
    let mut bytes = [0u8; 8];
    if let Ok(mut source) = File::open("/dev/urandom") {
        if source.read_exact(&mut bytes).is_ok() {
            let value = u64::from_le_bytes(bytes);
            if value != 0 {
                return value;
            }
        }
    }
    // Fallback where /dev/urandom is unavailable (e.g. Windows).
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|duration| duration.as_nanos() as u64)
        .unwrap_or(0);
    let value = nanos ^ ((std::process::id() as u64) << 32) ^ 0x9e37_79b9_7f4a_7c15;
    if value == 0 { 1 } else { value }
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
    let mut seed = seed();
    let password: String = (0..length)
        .map(|_| charset[(next_random(&mut seed) as usize) % charset.len()])
        .collect();
    println!("🔐 Generated password ({} chars):", length);
    println!("{}", password);
}
