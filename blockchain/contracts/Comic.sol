// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract Comic {
    struct ComicItem {
        uint256 id;
        address creator;
    }

    uint256 public constant PRICE = 1 ether;
    uint256 public totalComics;

    mapping(uint256 => ComicItem) public comics;

    event ComicCreated(uint256 indexed id, address creator);
    event ComicPurchased(uint256 indexed id, address buyer, uint256 price);

    function buyComic(uint256 comicId) external payable {
        require(msg.value == PRICE, "Price must be exactly 1 ETH");

        // 👉 AUTO CREATE nếu chưa tồn tại
        if (comics[comicId].id == 0) {
            comics[comicId] = ComicItem({
                id: comicId,
                creator: msg.sender
            });

            if (comicId > totalComics) {
                totalComics = comicId;
            }

            emit ComicCreated(comicId, msg.sender);
        }

        payable(comics[comicId].creator).transfer(msg.value);

        emit ComicPurchased(comicId, msg.sender, msg.value);
    }
}
