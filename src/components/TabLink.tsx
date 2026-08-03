import type { MouseEvent } from 'react';
import type { CronFieldType } from '../types';

type TabLinkProps = {
    isActive: boolean;
    identifier: CronFieldType;
    Label: string;
    setType: (tab: CronFieldType) => void;
};
function TabLink(props: TabLinkProps) {

    function changeTab(e: MouseEvent<HTMLAnchorElement>) {
        e.preventDefault();
        props.setType(props.identifier);

    }

    return (
        <li key={props.identifier} className="nav-item">
            <a className={`nav-link ${props.isActive?"active":""}`} href="#" onClick={changeTab}>{props.Label}</a>
        </li>
    )
}

export default TabLink
