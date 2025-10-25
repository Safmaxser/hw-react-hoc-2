import { VideoWithRatingCover, ArticleWithRatingCover } from '..';
import type { IframeItemModel, VideoItemModel, ArticleItemModel } from '../../models';

export type ListProps = {
  list: IframeItemModel[]
}

export function List({ list }: ListProps) {
  return list.map(item => {
    switch (item.type) {
      case 'video':
        return (
          <VideoWithRatingCover key={item.id} {...item as VideoItemModel} />
        );

      case 'article':
        return (
          <ArticleWithRatingCover key={item.id} {...item as ArticleItemModel} />
        );
    }
  });
}
