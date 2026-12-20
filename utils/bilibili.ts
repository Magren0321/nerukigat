export const isBvid = (value: string) => /^BV[0-9A-Za-z]{10}$/.test(value);

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

export function parseBilibiliVideo(payload: unknown) {
  if (!isObject(payload) || payload.code !== 0 || !isObject(payload.data)) {
    return null;
  }

  const { title, pic, owner, duration, dimension } = payload.data;
  if (typeof title !== 'string' || !title.trim()) return null;

  const portrait =
    isObject(dimension) &&
    typeof dimension.width === 'number' &&
    typeof dimension.height === 'number' &&
    (dimension.rotate === 1
      ? dimension.width > dimension.height
      : dimension.height > dimension.width);

  return {
    title: title.trim(),
    author:
      isObject(owner) && typeof owner.name === 'string'
        ? owner.name
        : undefined,
    cover:
      typeof pic === 'string' &&
      /^https?:\/\/i[012]\.hdslb\.com\/bfs\/archive\/[\w-]+\.(jpe?g|png|webp)$/i.test(
        pic
      )
        ? pic.replace(/^http:/i, 'https:')
        : undefined,
    duration:
      typeof duration === 'number' && duration > 0 ? duration : undefined,
    portrait,
  };
}

export type BilibiliVideo = NonNullable<ReturnType<typeof parseBilibiliVideo>>;
