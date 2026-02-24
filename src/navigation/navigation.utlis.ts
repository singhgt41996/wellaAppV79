const allowed = ['PointLedger', 'SchemeList', 'Notification'];
export const getScreenFromPath = (path: string | undefined | null) => {
  if (!path || !allowed.includes(path)) return null;

  if (allowed.includes(path)) {
    return {screen: path, params: {}};
  }

  //     // example dynamic screen
  //   if (path.startsWith('RewardProductDetail/')) {
  //     const [, id] = path.split('/');
  //     return { screen: 'RewardProductDetail', params: { id } };
  //   }

  return null;
};
