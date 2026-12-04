type EnvironmentVariable =
  | 'STANDARD_USERNAME'
  | 'LOCKED_OUT_USERNAME'
  | 'PERFORMANCE_GLITCH_USERNAME'
  | 'SAUCE_PASSWORD';

export function requireEnv(name: EnvironmentVariable) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Set ${name} in .env using .env.example as a reference.`);
  }
  return value;
}
