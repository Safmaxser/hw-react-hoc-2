import { Component, type ComponentType } from 'react';
import type { IframeItemModel } from '../../models';
import { Popular, New } from '../../components';

export type withRatingCoverProps = IframeItemModel;

export const withRatingCover = <P extends withRatingCoverProps>(WrappedComponent: ComponentType<P>) => {
  return class extends Component<P> {
    render() {   
      if (this.props.views > 1000) {
        return <Popular children={<WrappedComponent {...(this.props as P)} />} />
      } else if (this.props.views < 100) {
        return <New children={<WrappedComponent {...(this.props as P)} />} />
      } else {
        return <WrappedComponent {...(this.props as P)} />
      }   
    }
  }
}
