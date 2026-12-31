function shares(total, people) {
  const each = Math.floor(total / people), left = total % people;
  return Array.from({ length: people }, (_, i) => each + (i < left ? 1 : 0));
}
