def shares(total, people):
    each, left = divmod(total, people)
    return [each + (i < left) for i in range(people)]
