/* eslint-disable @typescript-eslint/no-explicit-any */
type TabLinkProps = {
    isActive:boolean;
    identifier:string;
    Label :string;
    setType: (tab:string) => void;
};
function TabLink(props: TabLinkProps) {

    function changeTab(e:any) {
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
